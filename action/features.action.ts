"use server";

import { after } from "next/server";
import { z } from "zod";
import { ensureUser, requireUserId } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { isPrismaError } from "@/lib/prisma-errors";
import type { Feature } from "@/lib/queries";
import {
  createFeatureSchema,
  featureTagSchema,
  idSchema,
} from "@/lib/validation";
import type { FeatureFormData, FeatureTag } from "@/lib/validation";

export async function createFeature(
  input: FeatureFormData & { postId: string },
): Promise<Feature> {
  const userId = await requireUserId();
  const { postId, title, description } = createFeatureSchema.parse(input);

  const board = await prisma.post.findUnique({
    where: { id: postId },
    select: { authorId: true, allowUserToCreateFeature: true },
  });
  if (
    !board ||
    (board.authorId !== userId && !board.allowUserToCreateFeature)
  ) {
    throw new Error("Not allowed to add features to this board");
  }

  return prisma.feature.create({
    data: { title, description, postId },
    select: {
      id: true,
      title: true,
      description: true,
      voteCount: true,
      tag: true,
    },
  });
}

export async function updateFeatureTag(
  featureId: string,
  tag: FeatureTag,
): Promise<void> {
  const userId = await requireUserId();
  await prisma.feature.update({
    where: { id: idSchema.parse(featureId), post: { authorId: userId } },
    data: { tag: featureTagSchema.parse(tag) },
    select: { id: true },
  });
}

export async function deleteFeature(featureId: string): Promise<void> {
  const userId = await requireUserId();
  await prisma.feature.delete({
    where: { id: idSchema.parse(featureId), post: { authorId: userId } },
    select: { id: true },
  });
}

/**
 * Sets the caller's vote to an explicit state. Unlike a toggle, repeating the
 * same request (double click, retry) cannot count twice or undo itself.
 */
export async function setVote(
  featureId: string,
  voted: boolean,
): Promise<{ voteCount: number; hasVoted: boolean }> {
  const userId = await requireUserId();
  const id = idSchema.parse(featureId);
  const hasVoted = z.boolean().parse(voted);
  // Looking up a new user in Clerk can take seconds, and the vote does not need it.
  after(() => ensureUser(userId));

  for (let attempt = 0; ; attempt++) {
    try {
      const [feature] = await prisma.$transaction([
        prisma.feature.update({
          where: { id },
          data: { voteCount: { increment: hasVoted ? 1 : -1 } },
          select: { voteCount: true },
        }),
        hasVoted
          ? prisma.vote.create({ data: { userId, featureId: id } })
          : prisma.vote.delete({
              where: { userId_featureId: { userId, featureId: id } },
            }),
      ]);
      return { voteCount: feature.voteCount, hasVoted };
    } catch (error) {
      // P2034: write conflict with another voter, safe to retry.
      if (isPrismaError(error, "P2034") && attempt < 4) {
        await new Promise((r) => setTimeout(r, 20 * 2 ** attempt * Math.random()));
        continue;
      }
      // Already in the requested state: the transaction rolled back, so just
      // report the current count.
      if (isPrismaError(error, hasVoted ? "P2002" : "P2025")) {
        const feature = await prisma.feature.findUniqueOrThrow({
          where: { id },
          select: { voteCount: true },
        });
        return { voteCount: feature.voteCount, hasVoted };
      }
      throw error;
    }
  }
}
