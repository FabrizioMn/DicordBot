const {Events}=require('discord.js');

module.exports={
    name:Events.InteractionCreate,
    async execute(interaction){
        if(!interaction.isChatInputCommand())return;
        const command=interaction.client.commands.get(interaction.commandName);
        if(!command){console.log('Papi tu comando no se encuentra kbron, fijate bien')};
        try{
            await command.execute(interaction);
        } catch(e){console.log(e)}
    }
}
