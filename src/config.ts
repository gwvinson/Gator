import fs from "fs";
import path from "path";
import os from "os";

type Config = {
    dbUrl: string;
    currentUserName: string;
};

// Write a Config object to gatorconfig.json.
export function setUser(username: string) {
    const config = readConfig();
    config.currentUserName = username;
    writeConfig(config);
}

// Reads the gatroconfig.json file and
// returns a Config obj based on its contents.
// If a config does not yet exist, a default
// config is created and written to the file
// system.
export function readConfig(): Config {
    try {
        const readResult = JSON.parse(fs.readFileSync(getConfigPath(), { encoding: "utf-8"}));
        return validateConfig(readResult);
    } catch (err) {
        const cfg: Config = {
            dbUrl: "postgres://example",
            currentUserName: "",
        };
        return cfg;
    }
}

function getConfigPath(): string {
    const homedir = os.homedir();
    const fp = path.join(homedir, ".gatorconfig.json");
    return fp;
}

function writeConfig(cfg: Config): void {
    const obj = { db_url: cfg.dbUrl, current_user_name: cfg.currentUserName };
    fs.writeFileSync(getConfigPath(), JSON.stringify(obj), { encoding : "utf-8" });
}

function validateConfig(rawConfig: any): Config {
    const dbUrl = rawConfig.db_url;
    const currentUserName = rawConfig.current_user_name;
    if (dbUrl === undefined) {
        throw new Error("rawConfig is missing db_url.");
    }
    return { dbUrl: dbUrl, currentUserName: currentUserName ?? ""};
}
