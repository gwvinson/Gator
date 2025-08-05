import { CommandHandler } from "./CommandHandler";

export type CommandsRegistry = Record<string, CommandHandler>;

export function registerCommand(
    registry: CommandsRegistry,
    cmdName: string,
    handler: CommandHandler) {
    registry[cmdName] = handler;
};

export async function runCommand(
    registry: CommandsRegistry,
    cmdName: string,
    ...args: string[]) {
    const cmd = registry[cmdName];
    if (cmd === undefined) {
        throw new Error(
            `Warning: ${cmdName} does not exist.`
        );
    }
    await cmd(cmdName, ...args);
}