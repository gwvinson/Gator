import { readConfig } from "src/config";
import { getUser } from "src/model/queries/users";
import { UserCommandHandler } from "./UserCommandHandler";
import { CommandHandler } from "./CommandHandler";

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async (cmdName: string, ...args: string[]) => {
        const username = readConfig().currentUserName;
        const user = await getUser(username);
        if (!user) {
            throw new Error(`User ${username} not found`);
        }

        return handler(cmdName, user, ...args);
    };
}