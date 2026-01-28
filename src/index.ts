import { Client } from "discord.js";
import { GatewayIntentBits } from "discord-api-types/v10";

import 'dotenv/config';


const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});


client.once("clientReady", () => {
    console.log(`Logged in as ${client.user?.tag}!`);
});


client.on("messageCreate", message => {
    if (message.author.bot) return; // ignore bots
    console.log(message);
    if (message.content === "!ping") {
        message.reply("Pong!").then();
    }
});


client.login(process.env.DISCORD_BOT_TOKEN!).then();
