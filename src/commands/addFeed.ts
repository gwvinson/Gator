import { readConfig } from "src/config";
import { createFeed, printFeed } from "src/model/queries/feed";
import { createFeedFollow } from "src/model/queries/feedFollows";
import { getUser } from "src/model/queries/users";
import { User } from "src/model/schema";

export async function handlerAddFeed(cmdName: string, user: User, ...args: string[]) {
    // Verify a username was provided.
    if (args.length < 2) {
        throw new Error(
            "The add feed command expects a feed name and url."
        );
    }

    // Get the feed name and url from the args.
    const feedName = args[0];
    const feedUrl = args[1];

    const feed = await createFeed(feedName, feedUrl, user.id);
    await createFeedFollow(feed.id, user.id);

    // Communicate function success.
    printFeed(feed, user);
}

