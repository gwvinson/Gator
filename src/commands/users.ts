import { readConfig } from "src/config";
import { getUsers } from "src/model/queries/users";

export async function handlerUsers(cmdName: string, ...args: string[]) {
    // Retrieve all User records from the db.
    const users = await getUsers();

    // Retrieve the current config and extract
    // the current username.
    const username = readConfig().currentUserName;

    // Iterate through all of the users. Log their name
    // and mark the current user as 'current'.
    for (const user of users) {
        if (user.name === username) {
            console.log(`* ${user.name} (current)`);
        } else {
            console.log(`* ${user.name}`);
        }
    }

    // Communicate function success.
    console.log("All users records removed.");
}