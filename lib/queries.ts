import "server-only";

import { cache } from "react";
import prisma from "@/lib/prisma";

// Reads used by server components. These live outside "use server" files so
// they are not exposed as endpoints. Selects leave out authorId on purpose.
const boardSelect = {
  id: true,
  url: true,
  title: true,
  theme: true,
  allowUserToCreateFeature: true,
} as const;

const featureSelect = {
  id: true,
  title: true,
  description: true,
  voteCount: true,
  tag: true,
} as const;

export const getPublicBoard = cache((url: string) =>
  prisma.post.findUnique({ where: { url }, select: boardSelect }),
);

export function getOwnedBoard(url: string, userId: string) {
  return prisma.post.findUnique({
    where: { url, authorId: userId },
    select: boardSelect,
  });
}

export function getOwnedBoards(userId: string) {
  return prisma.post.findMany({
    where: { authorId: userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      url: true,
      theme: true,
      _count: { select: { features: true } },
    },
  });
}

export function getFeatures(postId: string) {
  return prisma.feature.findMany({
    where: { postId },
    orderBy: [{ voteCount: "desc" }, { id: "asc" }],
    select: featureSelect,
  });
}

/** Loads features and the caller's votes in two queries, not one per feature. */
export async function getFeaturesWithVotes(
  postId: string,
  userId: string | null,
) {
  const features = await getFeatures(postId);
  if (!userId || features.length === 0) {
    return features.map((feature) => ({ ...feature, hasVoted: false }));
  }

  const votes = await prisma.vote.findMany({
    where: { userId, featureId: { in: features.map(({ id }) => id) } },
    select: { featureId: true },
  });
  const voted = new Set(votes.map(({ featureId }) => featureId));
  return features.map((feature) => ({
    ...feature,
    hasVoted: voted.has(feature.id),
  }));
}

export type Board = NonNullable<Awaited<ReturnType<typeof getPublicBoard>>>;
export type Feature = Awaited<ReturnType<typeof getFeatures>>[number];
export type VotableFeature = Awaited<
  ReturnType<typeof getFeaturesWithVotes>
>[number];
