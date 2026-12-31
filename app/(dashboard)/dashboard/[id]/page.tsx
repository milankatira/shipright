import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getFeatures, getOwnedBoard } from "@/lib/queries";
import { decodeSlug } from "@/lib/slug";
import { BoardSettings } from "./board-settings";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function BoardSettingsPage({ params }: PageProps) {
    const [{ id }, { userId, redirectToSignIn }] = await Promise.all([params, auth()]);
    if (!userId) return redirectToSignIn();

    const url = decodeSlug(id);
    const board = url && (await getOwnedBoard(url, userId));
    if (!board) notFound();

    const features = await getFeatures(board.id);
    return <BoardSettings initialBoard={board} initialFeatures={features} />;
}
