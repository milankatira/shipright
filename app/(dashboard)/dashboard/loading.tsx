import PostShimmer from "@/components/Shimmer/PostShimmer";
import { Card } from "@/components/ui/card";

export default function Loading() {
    return (
        <div className="p-6 max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }, (_, index) => (
                <Card key={index} className="p-4">
                    <PostShimmer />
                </Card>
            ))}
        </div>
    );
}
