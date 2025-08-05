import { XMLParser } from "fast-xml-parser";

type RSSFeed = {
    channel: {
        title: string;
        link: string;
        description: string;
        item: RSSItem[];
    };
};

type RSSItem = {
    title: string;
    link: string;
    description: string;
    pubDate: string;
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
    // Fetch the feed. Setting the User-Agent
    // header to gator as this is common practice.
    const res = await fetch(feedURL, {
        method: "GET",
        mode: "cors",
        headers: {
            "User-Agent": "gator"
        }
    });

    // Resolve the response to a string.
    const feed = await res.text();

    // Parse the XML.
    const parser = new XMLParser();
    const rssFeed = parser.parse(feed);


    // Extract the channel field from the rssFeed
    // object. If the channel field DNE, throw an
    // error.
    const channel = rssFeed.rss.channel;
    if (!channel) {
        throw new Error(
            `RSS Feed at ${feedURL} has no channel property.`
        );
    }

    // Extract the channel's items.
    let items = channel.item;
    const extractedItems: RSSItem[] = [];
    // If the item property is not an array
    // set the items variable to an empty array.
    if (!Array.isArray(items)) {
        items = [];
    }

    for (const item of items) {
        // Extract the relevant data from each item.
        const title = item.title;
        const link = item.link;
        const description = item.description;
        const pubDate = item.pubDate;

        // If any relevant data is missing, skip this.
        if (!title || !link || !description || !pubDate) {
            continue;
        }

        extractedItems.push({ title, link, description, pubDate });
    }

    // Return an assembled result.
    const result = {
        channel: {
            title: channel.title,
            link: channel.link,
            description: channel.description,
            item: extractedItems
        }
    };
    return result;
}