import { User } from "src/model/schema";
import { getFeedByUrl } from "src/model/queries/feed";
import { createFeedFollow } from "src/model/queries/feedFollows";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {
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
    const feedId = (await getFeedByUrl(url)).id;

    // Create the feed_follows record.
    const feedFollowData = await createFeedFollow(feedId, user.id);

    // Log the feed name and username of the new
    // feed_follows record to the console.
    console.log(`${feedFollowData.userName} is now following ${feedFollowData.feedName}.`);
}