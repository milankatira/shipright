"use server";

import { randomBytes } from "node:crypto";
import { z } from "zod";
import { ensureUser, requireUserId } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { isPrismaError } from "@/lib/prisma-errors";
import { slugify } from "@/lib/slug";
import { boardNameSchema, idSchema, themeSchema } from "@/lib/validation";
import type { Theme } from "@/lib/validation";

export async function createPost(name: string): Promise<{ url: string }> {
  const userId = await requireUserId();
  const title = boardNameSchema.parse(name);
  await ensureUser(userId);

  const slug = slugify(title);
  for (let attempt = 0; attempt < 3; attempt++) {
    // Slugs are unique across all users, so add a suffix when one is taken.
    const url =
      attempt === 0 ? slug : `${slug}-${randomBytes(3).toString("hex")}`;
    try {
      const post = await prisma.post.create({
        data: { title, url, authorId: userId },
        select: { url: true },
      });
      return post;
    } catch (error) {
      if (!isPrismaError(error, "P2002")) throw error;
    }
  }
  throw new Error("Could not create board");
}

// The mutations below put authorId in the where clause, so the ownership check
// and the write are a single operation. Prisma throws P2025 for non-owners.

export async function deletePost(postId: string): Promise<void> {
  const userId = await requireUserId();
  await prisma.post.delete({
    where: { id: idSchema.parse(postId), authorId: userId },
    select: { id: true },
  });
}

export async function updatePostTheme(
  postId: string,
  theme: Theme,
): Promise<void> {
  const userId = await requireUserId();
  await prisma.post.update({
    where: { id: idSchema.parse(postId), authorId: userId },
    data: { theme: themeSchema.parse(theme) },
    select: { id: true },
  });
}

export async function updatePostAllowUserToCreateFeature(
  postId: string,
  allow: boolean,
): Promise<void> {
  const userId = await requireUserId();
  await prisma.post.update({
    where: { id: idSchema.parse(postId), authorId: userId },
    data: { allowUserToCreateFeature: z.boolean().parse(allow) },
    select: { id: true },
  });
}
