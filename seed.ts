import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    // Your Clerk user id, e.g. SEED_USER_ID=user_abc123 yarn seed
    const userId = process.env.SEED_USER_ID;
    if (!userId) throw new Error("Set SEED_USER_ID to your Clerk user id");

    // Create a Post
    const post = await prisma.post.create({
        data: {
            url: "my-first-post",
            published: true,
            theme: "CYBERPUNK",
            authorId: userId,
            title: "My First Post",
            features: {
                create: [
                    {
                        title: "Dark Mode",
                        description: "A sleek dark mode for better readability.",
                        tag: "SHIPPED",
                    },
                    {
                        title: "Live Chat",
                        description: "Real-time chat feature for better engagement.",
                        tag: "WORK_IN_PROGRESS",
                    },
                ],
            },
        },
        include: {
            features: true,
        },
    });

    console.log("Seeded post with features:", post);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
