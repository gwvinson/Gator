import { getFeedByUrl, getNextFeedToFetch, markFeedFetched } from "src/model/queries/feed";
import { fetchFeed } from "./rss";
import { createPost } from "src/model/queries/posts";

export async function scrapeFeeds() {
    const next = await getNextFeedToFetch();
    await markFeedFetched(next.id);
    const feed = await fetchFeed(next.url);
    for (const item of feed.channel.item) {
        await createPost(item.title, item.link, item.description, new Date(item.pubDate), next.id);
    }
}