import { cleanUsers } from "src/model/queries/users";

export async function handlerReset(cmdName: string, ...args: string[]) {
    // Remove all user records from the users table.
    await cleanUsers();

    // Communicate function success.
    console.log("All users records removed.");
}