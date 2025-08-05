import { User } from "src/model/schema";
import { getFeedFollowsForUser } from "src/model/queries/feedFollows";

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) {
    // Fetch the feeds data.
    const feedFollowData = await getFeedFollowsForUser(user.id);

    // Output the feeds data.
    for (const feed of feedFollowData) {
        console.log(feed.feedName);
    }
}