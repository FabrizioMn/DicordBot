const {Client,GatewayIntentBits,Collection} = require('discord.js');
const {token}= require('./config/config.json');


const client= new Client({
    intents:[
        GatewayIntentBits.Guilds,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildVoiceStates
    ]
});



client.commands=new Collection;
require('./handlers/events')(client);
require('./handlers/commands')(client);
client.login(token);