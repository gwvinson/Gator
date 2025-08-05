import { getPostsForUser, logPost } from "src/model/queries/posts";
import { User } from "src/model/schema";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
    // Set a default limit of 2 for the browse command.
    let limit = 2;

    // Retrieve the custom limit argument if present.
    if (args.length === 1) {
        const limitArg = parseInt(args[0], 10);
        if (!isNaN(limitArg)) {
            limit = limitArg;
        }
    }
    
    // Retrieve the posts for the user.
    const posts = await getPostsForUser(user.id, limit);
    for (const post of posts) {
        logPost(post);
    }
}