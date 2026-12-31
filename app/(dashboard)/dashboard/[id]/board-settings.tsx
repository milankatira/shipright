"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronUp, Files, Trash2 } from "lucide-react";
import { createFeature, deleteFeature, updateFeatureTag } from "@/action/features.action";
import { deletePost, updatePostAllowUserToCreateFeature, updatePostTheme } from "@/action/post.action";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { Board, Feature } from "@/lib/queries";

const subscribeToNothing = () => () => {};

interface BoardSettingsProps {
    initialBoard: Board;
    initialFeatures: Feature[];
}

export function BoardSettings({ initialBoard, initialFeatures }: BoardSettingsProps) {
    const { toast } = useToast();
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const [board, setBoard] = useState(initialBoard);
    const [features, setFeatures] = useState(initialFeatures);
    const [newFeature, setNewFeature] = useState({ title: "", description: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDeletingFeature, setIsDeletingFeature] = useState<string | null>(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    // The origin is only known in the browser, so it is empty during SSR.
    const origin = useSyncExternalStore(
        subscribeToNothing,
        () => window.location.origin,
        () => "",
    );
    const publicPath = `/board/${encodeURIComponent(board.url)}`;
    const publicUrl = `${origin}${publicPath}`;

    const handleFeatureSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (!newFeature.title.trim() || !newFeature.description.trim()) {
            toast({
                title: "Error",
                description: "Please fill in all fields",
                variant: "destructive",
            });
            setIsSubmitting(false);
            return;
        }

        try {
            const createdFeature = await createFeature({
                title: newFeature.title,
                description: newFeature.description,
                postId: board.id,
            });

            setFeatures((prev) => [...prev, createdFeature]);
            setNewFeature({ title: "", description: "" });
            toast({
                title: "Success",
                description: "Feature created successfully!",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to create feature",
                variant: "destructive",
            });
            console.error("Error creating feature:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteFeature = async (featureId: string) => {
        setIsDeletingFeature(featureId);
        try {
            await deleteFeature(featureId);
            setFeatures((prev) => prev.filter((feature) => feature.id !== featureId));
            toast({
                title: "Success",
                description: "Feature deleted successfully",
            });
        } catch (err) {
            toast({
                title: "Error",
                description: "Failed to delete feature",
                variant: "destructive",
            });
            console.error("Error deleting feature:", err);
        } finally {
            setIsDeletingFeature(null);
        }
    };

    const handleDeleteBoard = async () => {
        startTransition(async () => {
            try {
                await deletePost(board.id);
                toast({
                    title: "Success",
                    description: "Board deleted successfully",
                });
                setShowDeleteModal(false);
                router.push("/dashboard");
            } catch (err) {
                toast({
                    title: "Error",
                    description: "Failed to delete board",
                    variant: "destructive",
                });
                console.error("Error deleting board:", err);
            }
        });
    };

    const handleTagChange = async (id: string, newTag: Feature["tag"]) => {
        try {
            await updateFeatureTag(id, newTag);
            setFeatures((prevFeatures) =>
                prevFeatures.map((feature) =>
                    feature.id === id ? { ...feature, tag: newTag } : feature
                )
            );
            toast({
                title: "Success",
                description: "Feature status updated",
            });
        } catch (err) {
            toast({
                title: "Error",
                description: "Failed to update feature status",
                variant: "destructive",
            });
            console.error("Error updating feature:", err);
        }
    };

    const handleAllowUserToCreateFeatureChange = async (checked: boolean) => {
        try {
            await updatePostAllowUserToCreateFeature(board.id, checked);
            setBoard((prev) => ({ ...prev, allowUserToCreateFeature: checked }));
            toast({
                title: "Success",
                description: `Feature creation for users ${checked ? 'enabled' : 'disabled'}.`,
            });
        } catch (err) {
            toast({
                title: "Error",
                description: "Failed to update feature creation setting",
                variant: "destructive",
            });
            console.error("Error updating allowUserToCreateFeature:", err);
        }
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(publicUrl);
            toast({ title: "Copied", description: "Public link copied" });
        } catch {
            toast({
                title: "Error",
                description: "Could not copy the link",
                variant: "destructive",
            });
        }
    };

    const handleThemeChange = async (newTheme: Board["theme"]) => {
        try {
            await updatePostTheme(board.id, newTheme);
            setBoard((prev) => ({ ...prev, theme: newTheme }));
        } catch (err) {
            toast({
                title: "Error",
                description: "Failed to update theme",
                variant: "destructive",
            });
            console.error("Error updating theme:", err);
        }
    };

    const themeStyles: { [key in Board["theme"]]: string } = {
        LIGHT: "bg-white text-black",
        DARK: "bg-black text-white",
        CUPCAKE: "bg-pink-100 text-pink-700",
        RETRO: "bg-amber-100 text-amber-800",
        AQUA: "bg-blue-500 text-blue-100",
        CYBERPUNK: "bg-yellow-500 text-black",
    };

    return (
        <div className="p-6 max-w-[1000px] mx-auto">
            <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6 text-black">
                <Card className="w-full md:w-2/5 p-4 h-fit">

                    <h1 className="text-3xl font-bold mb-4">{board.title}</h1>

                    <div className="mb-4">
                        <label className="text-sm font-medium text-muted-foreground">Theme:</label>
                        <Select
                            value={board.theme}
                            onValueChange={(value) => handleThemeChange(value as Board["theme"])}
                        >
                            <SelectTrigger
                                className={`w-full border p-2 rounded ${themeStyles[board.theme]}`}
                            >
                                <SelectValue placeholder="Select a theme" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Themes</SelectLabel>
                                    {Object.entries(themeStyles).map(([theme, styles]) => (
                                        <SelectItem
                                            key={theme}
                                            value={theme}
                                            className={styles}
                                        >
                                            {theme.charAt(0) + theme.slice(1).toLowerCase()}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="mb-4">
                        <span className="block text-gray-700">Public link:</span>
                        <div className="flex items-center space-x-2 border border-gray-100 bg-white rounded-lg px-2">
                            <input
                                type="text"
                                value={publicUrl}
                                aria-label="Public link"
                                readOnly
                                className="w-full p-2  font-bold  rounded focus:outline-none"
                            />
                            <button type="button" aria-label="Copy public link" onClick={handleCopy}>
                                <Files className="bg-white w-8 h-8 hover:bg-black p-1 rounded-md text-black hover:text-white transition-all duration-300" />
                            </button>
                            <Link href={publicPath} aria-label="Open public board">
                                <ArrowUpRight className="bg-white w-8 h-8 hover:bg-black p-1 rounded-md text-black hover:text-white transition-all duration-300" />
                            </Link>
                        </div>
                    </div>

                    {/* Checkbox for allowing user feature creation */}
                    <div className="mb-4 flex items-center">
                        <Checkbox
                            id="allowUserToCreateFeature"
                            checked={board.allowUserToCreateFeature}
                            onCheckedChange={(checked) => handleAllowUserToCreateFeatureChange(checked === true)}
                            className="mr-2" // Keep existing styling if needed
                        />
                        <label htmlFor="allowUserToCreateFeature" className="text-sm font-medium text-gray-700">
                            Allow users to suggest features
                        </label>
                    </div>

                    <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
                        <DialogTrigger asChild>
                            <Button variant="ghost" className="px-2 py-6">
                                <Trash2 className="mr-2" />
                                Delete
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Delete Board</DialogTitle>
                                <DialogDescription>
                                    Are you sure you want to delete this board? This action cannot be undone.
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter className="flex space-x-2">
                                <Button
                                    variant="outline"
                                    onClick={() => setShowDeleteModal(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="destructive"
                                    onClick={handleDeleteBoard}
                                    disabled={isPending}
                                >
                                    {isPending ? (
                                        <LoadingSpinner size="sm" />
                                    ) : (
                                        "Delete Board"
                                    )}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>


                </Card>
                <div className="w-full md:w-3/5 p-4">
                    {/* Feature Submission Form */}
                    <Card className="mb-8 p-8">
                        <h2 className="text-xl font-semibold mb-4">Suggest a Feature</h2>
                        <form onSubmit={handleFeatureSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Input
                                    type="text"
                                    placeholder="Short, descriptive title"
                                    aria-label="Feature title"
                                    maxLength={120}
                                    value={newFeature.title}
                                    onChange={(e) =>
                                        setNewFeature({ ...newFeature, title: e.target.value })
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Textarea
                                    placeholder="Description"
                                    aria-label="Feature description"
                                    maxLength={2000}
                                    value={newFeature.description}
                                    onChange={(e) =>
                                        setNewFeature({ ...newFeature, description: e.target.value })
                                    }
                                    className="min-h-[100px]"
                                />
                            </div>
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <LoadingSpinner size="sm" />
                                        Creating...
                                    </>
                                ) : (
                                    "Create Post"
                                )}
                            </Button>
                        </form>
                    </Card>

                    {/* Features List */}
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Features List</h2>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500">{features.length} features</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {features.length === 0 ? (
                                <Card className="p-8 text-center bg-gray-50 border border-dashed border-gray-200">
                                    <h3 className="text-xl font-semibold mb-3 text-gray-800">No features yet!</h3>
                                    <p className="text-gray-600 max-w-md mx-auto">Share your board with the world and start collecting valuable feedback from your users.</p>
                                </Card>
                            ) : (
                                features.map((feature) => (
                                    <Card
                                        key={feature.id}
                                        className="p-6 hover:shadow-lg transition-shadow duration-200"
                                    >
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                        feature.tag === 'NEW' ? 'bg-blue-50 text-blue-700' :
                                                        feature.tag === 'WORK_IN_PROGRESS' ? 'bg-yellow-50 text-yellow-700' :
                                                        feature.tag === 'SHIPPED' ? 'bg-green-50 text-green-700' :
                                                        'bg-red-50 text-red-700'
                                                    }`}>
                                                        {feature.tag.replace(/_/g, ' ')}
                                                    </span>
                                                </div>
                                                <p className="text-gray-600 mb-4">{feature.description}</p>
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-1.5">
                                                        <ChevronUp
                                                            aria-hidden
                                                            className="h-5 w-5 text-gray-500"
                                                            strokeWidth={2.5}
                                                        />
                                                        <span className="text-sm font-medium text-gray-700">{feature.voteCount}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-3">
                                                <Select
                                                    value={feature.tag}
                                                    onValueChange={(value) => handleTagChange(feature.id, value as Feature["tag"])}
                                                >
                                                    <SelectTrigger className="w-[150px] bg-white">
                                                        <SelectValue placeholder="Update status" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectGroup>
                                                            <SelectLabel className="text-xs font-semibold text-gray-500">Status</SelectLabel>
                                                            <SelectItem value="NEW" className="flex items-center gap-2">
                                                                <span className="flex items-center gap-1.5">⭐ New</span>
                                                            </SelectItem>
                                                            <SelectItem value="WORK_IN_PROGRESS">
                                                                <span className="flex items-center gap-1.5">🏗️ In Progress</span>
                                                            </SelectItem>
                                                            <SelectItem value="SHIPPED">
                                                                <span className="flex items-center gap-1.5">✅ Shipped</span>
                                                            </SelectItem>
                                                            <SelectItem value="CANCELLED">
                                                                <span className="flex items-center gap-1.5">❌ Cancelled</span>
                                                            </SelectItem>
                                                        </SelectGroup>
                                                    </SelectContent>
                                                </Select>
                                                <Button
                                                    variant="ghost"
                                                    onClick={() => handleDeleteFeature(feature.id)}
                                                    className="text-gray-500 hover:text-red-600 hover:bg-red-50"
                                                    disabled={isDeletingFeature === feature.id}
                                                >
                                                    {isDeletingFeature === feature.id ? (
                                                        <LoadingSpinner size="sm" />
                                                    ) : (
                                                        <div className="flex items-center gap-2">
                                                            <Trash2 className="h-4 w-4" />
                                                            <span>Delete</span>
                                                        </div>
                                                    )}
                                                </Button>
                                            </div>
                                        </div>
                                    </Card>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
