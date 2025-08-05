import { scrapeFeeds } from "src/rss/scrapeFeeds";

export async function handlerAgg(cmdName: string, ...args: string[]) {
    if (args.length === 0) {
        throw new Error(
            "The agg command expects a time_between_reqs argument."
        );
    }
    
    // Determine the amount of time between each
    // fetch.
    const durationStr = args[0];
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);
    if (!match) {
        throw new Error(
            "The time_between_reqs argument is invalid."
        );
    }
    const interval = match[2];
    const amount = parseInt(match[1], 10);

    // Calculate the timeBetweenRequests (in ms).
    // We use 30 seconds by default.
    let timeBetweenRequests = 30_000;
    if (interval === "ms") {
        timeBetweenRequests = amount;
    } else if (interval === "s") {
        timeBetweenRequests = amount * 1_000;
    } else if (interval === "m") {
        timeBetweenRequests = amount * 60 * 1_000;
    } else if (interval === "h") {
        timeBetweenRequests = amount * 60 * 60 * 1_000;
    }
    // Communicate to the user how often feeds are being collected.
    console.log(`Collecting feeds every ${timeBetweenRequests / 1_000}s`);

    // Start the fetch loop.
    scrapeFeeds().catch(handleError);

    // Set the fetch to execute on the interval.
    const loopInterval = setInterval(() => {
        scrapeFeeds().catch(handleError);
    }, timeBetweenRequests);

    // Add a SIGINT listener to shut down the
    // scrapeFeeds loop.
    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log("Shutting down feed aggregator...");
            clearInterval(loopInterval);
            resolve();
        });
    });
}

function handleError(error: Error) {
    console.error("Error during feed scraping:", error.message)
}