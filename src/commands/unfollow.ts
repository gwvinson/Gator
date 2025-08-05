import { User } from "src/model/schema";
import { getFeedByUrl } from "src/model/queries/feed";
import { createFeedFollow, deleteFeedFollow } from "src/model/queries/feedFollows";

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
    // Verify a username was provided.
    if (args.length === 0) {
        throw new Error(
            "The following command expects a feed url argument."
        );
    }

    // Extract the feed URL from the args.
    const url = args[0];

    // Query the feed with the matching URL
    // and extract it's ID.
    const feed = await getFeedByUrl(url);
    const feedId = feed.id;
    if (!feedId) {
        console.log(`${user.name} is not following a feed at ${url}.`)
        return;
    }

    // Delete the feed_follows record.
    await deleteFeedFollow(feedId, user.id);

    // Log the feed name and username of the new
    // feed_follows record to the console.
    console.log(`${user.name} is has unfollowed ${feed.name}.`);
}