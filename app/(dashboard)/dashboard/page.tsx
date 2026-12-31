import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ensureUser } from "@/lib/auth";
import { getOwnedBoards } from "@/lib/queries";
import { CreateBoardForm } from "./create-board-form";

export default async function DashboardPage() {
    const { userId, redirectToSignIn } = await auth();
    if (!userId) return redirectToSignIn();

    const [boards] = await Promise.all([
        getOwnedBoards(userId),
        ensureUser(userId),
    ]);

    return (
        <div className="p-6 max-w-[1000px] mx-auto">
            <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6">
                {/* Create Board Form */}
                <Card className="w-full md:w-1/3 p-8 h-fit">
                    <h2 className="font-bold text-lg mb-4">
                        Build features users <span className="bg-black text-white p-2 rounded-lg">really</span> want
                    </h2>
                    <CreateBoardForm />
                </Card>

                {/* Boards List */}
                <div className="w-full md:w-2/3 p-4">
                    <h2 className="font-bold text-black mb-4">{boards.length} Boards</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {boards.length === 0 ? (
                            <div className="col-span-2 text-center p-8">
                                <h3 className="text-xl font-semibold mb-2">No boards yet</h3>
                                <p className="text-gray-500 mb-4">Create your first board to get started!</p>
                            </div>
                        ) : (
                            boards.map((board) => (
                                <Link href={`/dashboard/${encodeURIComponent(board.url)}`} key={board.id}>
                                    <Card className="p-4 hover:bg-black hover:text-white transition-colors">
                                        <div className="flex flex-row justify-between items-center">
                                            <h3 className="font-bold text-lg">{board.title}</h3>
                                            <ArrowRight />
                                        </div>
                                    </Card>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
