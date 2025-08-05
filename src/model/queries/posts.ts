import { db } from "..";
import { desc, eq } from "drizzle-orm";
import { feedFollows, feeds, Post, posts } from "../schema";

export type LWPost = {
    title: string,
    url: string,
    description: string | null,
    publishedAt: Date,
};

export async function createPost(title: string, url: string, description: string | undefined, publishedAt: Date, feedId: string) {
    const [result] = await db
        .insert(posts)
        .values({ 
            title: title,
            url: url,
            description: description,
            publishedAt: publishedAt,
            feedId: feedId
        })
        .returning();
    return result;
}

export async function getPostsForUser(userId: string, limit: number | undefined): Promise<LWPost[]> {
    const results = await db
        .select({
            title: posts.title,
            url: posts.url,
            description: posts.description,
            publishedAt: posts.publishedAt,
        })
        .from(posts)
        .innerJoin(feeds, eq(posts.feedId, feeds.id))
        .innerJoin(feedFollows, eq(feedFollows.feed_id, feeds.id))
        .where(eq(feedFollows.user_id, userId))
        .orderBy(desc(posts.publishedAt))
        .limit(limit ?? 2);

    return results
}

export function logPost(post: LWPost) {
    console.log(`Title: ${post.title}`);
    console.log(`URL: ${post.url}`);
    if (post.description !== undefined) {
        console.log(`Description: ${post.description}`);
    }
    console.log(`publishedAt: ${post.publishedAt.toString()}`);
    console.log("----------------------------");
}