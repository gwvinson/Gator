import { db } from "..";
import { feedFollows, feeds, users } from "../schema";
import { and, eq } from "drizzle-orm";

export async function createFeedFollow(feedId: string, userId: string) {
    await db.insert(feedFollows).values({ feed_id: feedId, user_id: userId}).execute();
    return await getFeedFollowData(feedId, userId);
}

export async function deleteFeedFollow(feedId: string, userId: string) {
    await db.delete(feedFollows).where(and(eq(feedFollows.feed_id, feedId), eq(feedFollows.user_id, userId)));
}

export async function getFeedFollowData(feedId: string, userId: string) {
        const [result] = await db
        .select({
            id: feedFollows.id,
            createdAt: feedFollows.createdAt,
            updatedAt: feedFollows.updatedAt,
            feedName: feeds.name,
            feedUrl: feeds.url,
            userName: users.name
        })
        .from(feedFollows)
        .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
        .innerJoin(users, eq(feedFollows.user_id, users.id))
        .where(and(eq(feedFollows.feed_id, feedId), eq(feedFollows.user_id, userId)));
        
        return result;
}

export async function getFeedFollowsForUser(userId: string) {
    return await db
        .select({
            id: feedFollows.id,
            createdAt: feedFollows.createdAt,
            updatedAt: feedFollows.updatedAt,
            feedName: feeds.name,
            feedUrl: feeds.url,
            userName: users.name
        })
        .from(feedFollows)
        .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
        .innerJoin(users, eq(feedFollows.user_id, users.id))
        .where(eq(feedFollows.user_id, userId));
}