import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getFeaturesWithVotes, getPublicBoard } from "@/lib/queries";
import { decodeSlug } from "@/lib/slug";
import { BoardView } from "./board-view";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function loadBoard(params: PageProps["params"]) {
  const url = decodeSlug((await params).id);
  const board = url && (await getPublicBoard(url));
  if (!board) notFound();
  return board;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { title } = await loadBoard(params);
  return {
    title: `${title} | Shipright`,
    description: `Suggest and vote on features for ${title}.`,
  };
}

export default async function BoardPage({ params }: PageProps) {
  const [board, { userId }] = await Promise.all([loadBoard(params), auth()]);
  const features = await getFeaturesWithVotes(board.id, userId);

  // Keyed by user so votes reload after signing in or out.
  return (
    <BoardView
      key={userId ?? "anonymous"}
      board={board}
      initialFeatures={features}
      initiallySignedIn={Boolean(userId)}
    />
  );
}
