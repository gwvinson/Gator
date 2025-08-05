import { setUser } from "src/config";
import { getUser } from "src/model/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]) {
    // Verify a username was provided.
    if (args.length === 0) {
        throw new Error(
            "The login command expects a username."
        );
    }

    // Update the config's current_user_name.
    const username = args[0];

    // Verify the user exists.
    const user = await getUser(username);
    if (!user) {
        throw new Error(
            `User ${username} has not been registered.` +
            " Use the register command to create this user."
        );
    }

    // Update the config's current user.
    setUser(username);

    // Communicate function success.
    console.log(`Username set: ${username}`);
}