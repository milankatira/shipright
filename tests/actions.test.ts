// Runs against a real MongoDB replica set, because authorization lives in the
// queries and votes use transactions. Example:
//   TEST_DATABASE_URL="mongodb://localhost:27017/shipright_test?directConnection=true" yarn test
import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";

const session = vi.hoisted(() => ({ userId: null as string | null }));

vi.mock("@clerk/nextjs/server", () => ({
  auth: async () => ({ userId: session.userId }),
  currentUser: async () =>
    session.userId && {
      id: session.userId,
      primaryEmailAddress: { emailAddress: `${session.userId}@example.com` },
    },
}));

// Outside a request there is no response to wait for, so run the work at once.
vi.mock("next/server", () => ({ after: (task: () => unknown) => void task() }));

const testUrl = process.env.TEST_DATABASE_URL;

describe.skipIf(!testUrl)("server actions", () => {
  const run = randomUUID().slice(0, 8);
  const owner = `owner_${run}`;
  const attacker = `attacker_${run}`;
  const voters = Array.from({ length: 5 }, (_, i) => `voter${i}_${run}`);

  let prisma: typeof import("@/lib/prisma").default;
  let posts: typeof import("@/action/post.action");
  let features: typeof import("@/action/features.action");
  let queries: typeof import("@/lib/queries");
  let boardId: string;
  let boardUrl: string;
  let featureId: string;

  const board = () => prisma.post.findUniqueOrThrow({ where: { id: boardId } });
  const feature = () =>
    prisma.feature.findUniqueOrThrow({ where: { id: featureId } });

  beforeAll(async () => {
    process.env.DATABASE_URL = testUrl;
    prisma = (await import("@/lib/prisma")).default;
    posts = await import("@/action/post.action");
    features = await import("@/action/features.action");
    queries = await import("@/lib/queries");
  });

  beforeEach(async () => {
    session.userId = owner;
    boardUrl = (await posts.createPost(`Board ${run}`)).url;
    boardId = (
      await prisma.post.findUniqueOrThrow({ where: { url: boardUrl } })
    ).id;
    featureId = (
      await features.createFeature({
        title: "Dark mode",
        description: "Please",
        postId: boardId,
      })
    ).id;
  });

  afterAll(async () => {
    const ids = [owner, attacker, ...voters];
    await prisma.post.deleteMany({ where: { authorId: { in: ids } } });
    await prisma.user.deleteMany({ where: { externalId: { in: ids } } });
    await prisma.$disconnect();
  });

  test.each([
    ["signed out", null],
    ["another user", attacker],
  ])("%s cannot change someone else's board", async (_, userId) => {
    session.userId = userId;
    const input = { title: "x", description: "x", postId: boardId };

    await expect(posts.deletePost(boardId)).rejects.toThrow();
    await expect(posts.updatePostTheme(boardId, "DARK")).rejects.toThrow();
    await expect(
      posts.updatePostAllowUserToCreateFeature(boardId, true),
    ).rejects.toThrow();
    await expect(features.createFeature(input)).rejects.toThrow();
    await expect(
      features.updateFeatureTag(featureId, "SHIPPED"),
    ).rejects.toThrow();
    await expect(features.deleteFeature(featureId)).rejects.toThrow();

    expect(await board()).toMatchObject({
      theme: "LIGHT",
      allowUserToCreateFeature: false,
    });
    expect((await feature()).tag).toBe("NEW");
  });

  test("the owner can manage the board", async () => {
    await posts.updatePostTheme(boardId, "DARK");
    await posts.updatePostAllowUserToCreateFeature(boardId, true);
    await features.updateFeatureTag(featureId, "SHIPPED");
    expect(await board()).toMatchObject({
      theme: "DARK",
      allowUserToCreateFeature: true,
    });
    expect((await feature()).tag).toBe("SHIPPED");

    await features.setVote(featureId, true);
    await posts.deletePost(boardId);
    expect(await prisma.feature.count({ where: { postId: boardId } })).toBe(0);
    expect(await prisma.vote.count({ where: { featureId } })).toBe(0);
  });

  test("visitors can suggest features only when the owner allows it", async () => {
    await posts.updatePostAllowUserToCreateFeature(boardId, true);
    session.userId = attacker;
    const input = { title: " Idea ", description: "x", postId: boardId };
    expect(await features.createFeature(input)).toMatchObject({
      title: "Idea",
      voteCount: 0,
    });
  });

  test("rejects Prisma filter objects and oversized input", async () => {
    const filter = { not: "" } as unknown as string;
    await expect(posts.deletePost(filter)).rejects.toThrow();
    await expect(features.deleteFeature(filter)).rejects.toThrow();
    await expect(features.setVote(filter, true)).rejects.toThrow();
    await expect(posts.createPost("x".repeat(81))).rejects.toThrow();
    await expect(posts.createPost("   ")).rejects.toThrow();
  });

  test("votes need a session and cannot be counted twice", async () => {
    session.userId = null;
    await expect(features.setVote(featureId, true)).rejects.toThrow(
      "Unauthorized",
    );

    session.userId = attacker;
    await Promise.all([1, 2, 3].map(() => features.setVote(featureId, true)));
    expect((await feature()).voteCount).toBe(1);
    expect(await features.setVote(featureId, true)).toEqual({
      voteCount: 1,
      hasVoted: true,
    });

    await features.setVote(featureId, false);
    expect(await features.setVote(featureId, false)).toEqual({
      voteCount: 0,
      hasVoted: false,
    });
    await expect(features.setVote("missing", true)).rejects.toThrow();
  });

  test("votes from different users are all counted", async () => {
    for (const voter of voters) {
      session.userId = voter;
      await features.setVote(featureId, true);
    }
    expect((await feature()).voteCount).toBe(voters.length);
  });

  test("reads are scoped to the caller and hide the author id", async () => {
    await features.setVote(featureId, true);
    expect(await queries.getOwnedBoard(boardUrl, attacker)).toBeNull();
    expect(await queries.getOwnedBoards(attacker)).toEqual([]);
    expect(await queries.getPublicBoard(boardUrl)).not.toHaveProperty(
      "authorId",
    );

    const hasVoted = async (userId: string | null) =>
      (await queries.getFeaturesWithVotes(boardId, userId))[0].hasVoted;
    expect(await hasVoted(owner)).toBe(true);
    expect(await hasVoted(attacker)).toBe(false);
    expect(await hasVoted(null)).toBe(false);
  });

  test("boards with the same name get different urls", async () => {
    expect((await posts.createPost(`Board ${run}`)).url).not.toBe(boardUrl);
  });
});
