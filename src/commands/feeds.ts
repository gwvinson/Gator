import { getFeedsWithUserData } from "src/model/queries/feed";

export async function handlerFeeds(cmdName: string, ...args: string[]) {
    // Fetch the feeds data.
    const feeds = await getFeedsWithUserData();

    // Output the feeds data.
    for (const feed of feeds) {
        console.log(JSON.stringify(feed))
    }
}