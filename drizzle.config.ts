import { defineConfig } from "drizzle-kit";
import { readConfig } from "./src/config.ts"

export default defineConfig({
    schema: "src/model/schema.ts",
    out: "src/model/migrations",
    dialect: "postgresql",
    dbCredentials: {
        url: readConfig().dbUrl,
    },
});