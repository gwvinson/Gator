import { db } from "..";
import { feeds, users } from "../schema";
import { Feed, User } from "../schema";
import { eq, sql } from "drizzle-orm";

export async function createFeed(name: string, url: string, userId: string) {
    const [result] = await db.insert(feeds).values({ name: name, url: url, user_id: userId }).returning();
    return result;
}

export async function getFeeds() {
    return await db.select().from(feeds);
}

export async function getFeedByUrl(url: string) {
    const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
    return result;
}

export async function getFeedsWithUserData() {
    return await db
    .select({
        feedName: feeds.name,
        feedUrl: feeds.url,
        userName: users.name
    })
    .from(feeds)
    .leftJoin(users, eq(feeds.user_id, users.id));
}

export function printFeed(feed: Feed, user: User) {
    console.log(JSON.stringify(feed));
    console.log(JSON.stringify(user));
}

export async function markFeedFetched(feedId: string) {
    const now = new Date();
    await db.update(feeds).set({ lastFetchedAt: now, updatedAt: now}).where(eq(feeds.id, feedId));
}

export async function getNextFeedToFetch() {
    const [result] = await db
        .select()
        .from(feeds)
        .orderBy(sql`${feeds.lastFetchedAt} ASC NULLS FIRST`)
    // If no result is present, throw an error
    // to be handled gracefully.
    if (!result) {
        throw new Error(
            "No next feed to fetch found."
        );
    }
    console.log(JSON.stringify(result));
    return result;
}