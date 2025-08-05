import { setUser } from "src/config";
import { createUser, getUser } from "src/model/queries/users";

export async function handlerRegister(cmdName: string, ...args: string[]) {
    // Verify a username was provided.
    if (args.length === 0) {
        throw new Error(
            "The register command expects a user name."
        );
    }

    // Retrieve the username from the args.
    const username = args[0];

    // Verify the user DNE.
    const existingUser = await getUser(username)
    if (existingUser) {
        throw new Error(
            `A user with username ${username} is already registered.`
        );
    }

    // Write the user to postgres.
    const user = await createUser(username);

    // Update the config to show the new user
    // as the current user.
    setUser(username);

    // Communicate function success.
    console.log(`User created. ${JSON.stringify(user)}`);
}