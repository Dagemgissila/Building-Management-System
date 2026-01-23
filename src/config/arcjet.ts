import { env } from "@/environments/env";
import arcjet, { shield, detectBot, slidingWindow } from "@arcjet/node";
const aj = arcjet({
    // Get your site key from https://app.arcjet.com and set it as an environment
    // variable rather than hard coding.
    key: env.arcjet.key!,
    rules: [
        shield({ mode: "LIVE" }),
        detectBot({
            mode: "LIVE",
            allow: [
                "CATEGORY:SEARCH_ENGINE", // Google, Bing, etc
                "CATEGORY:PREVIEW", // Link previews e.g. Slack, Discord
            ],
        }),
        slidingWindow({
            mode: 'LIVE',
            interval: '2s',
            max: 5
        })
    ],
});

export default aj;