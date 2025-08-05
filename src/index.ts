import { CommandsRegistry, registerCommand, runCommand } from "./commands/CommandRegistry";
import { handlerReset } from "./commands/reset";
import { handlerLogin } from "./commands/login";
import { handlerRegister } from "./commands/register";
import { handlerUsers } from "./commands/users";
import { handlerAgg } from "./commands/agg";
import { handlerAddFeed } from "./commands/addFeed";
import { handlerFeeds } from "./commands/feeds";
import { handlerFollow } from "./commands/follow";
import { handlerFollowing } from "./commands/following";
import { middlewareLoggedIn } from "./commands/middleware";
import { handlerUnfollow } from "./commands/unfollow";
import { handlerBrowse } from "./commands/browse";

async function main() {
    try {
        const registry: CommandsRegistry = {};
        registerCommand(registry, "login", handlerLogin);
        registerCommand(registry, "register", handlerRegister);
        registerCommand(registry, "reset", handlerReset);
        registerCommand(registry, "users", handlerUsers);
        registerCommand(registry, "agg", handlerAgg);
        registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed));
        registerCommand(registry, "feeds", handlerFeeds);
        registerCommand(registry, "follow", middlewareLoggedIn(handlerFollow));
        registerCommand(registry, "following", middlewareLoggedIn(handlerFollowing));
        registerCommand(registry, "unfollow", middlewareLoggedIn(handlerUnfollow));
        registerCommand(registry, "browse", middlewareLoggedIn(handlerBrowse));
        const pArgs = process.argv.slice(2);
        if (pArgs.length === 0) {
            throw new Error(
                "Every command expects at least one argument."
            );
        }
        const cmdName = pArgs[0];
        const cmdArgs = pArgs.slice(1);
        await runCommand(registry, cmdName, ...cmdArgs);
        process.exit(0);
    } catch (err) {
        if (err instanceof Error) {
            console.error(err);
        } else {
            console.log("An unknown error has occurred.");
        }
        process.exit(1);
    }
}

main();