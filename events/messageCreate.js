const {Events}=require('discord.js');
const {prefix}=require('../config/config.json');

module.exports={
    name:Events.MessageCreate,
    execute(message,client){
        const {author,guild,content,member} = message;

        if(!guild || author.bot || !member)return;
        if(content==='')return;
        if(!content.trim().startsWith(prefix)) return;
        const args=content.slice(prefix.length).trim().split(/ +/);
        const commandName= args.shift().toLowerCase();
        const command=client.commands.get(commandName);
        if(!command)return;
        try{
            command.execute(message,args);
        } catch(e){console.log(e)}
    }
}
