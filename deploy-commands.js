const {readdirSync} =require('node:fs');
const {join} =require('node:path');
const {REST,Routes}=require('discord.js');
const {token,guildId,clientId}=require('./config/config.json');

const commands=[];


const commandPath=join(__dirname,'commands');
const commandFolders=readdirSync(commandPath);
for(const folder of commandFolders){
    const folderPath=join(commandPath,folder);
    const folderFiles=readdirSync(folderPath).filter(file=>file.endsWith('.js'));
    for(const file of folderFiles){
        const filePath=join(folderPath,file)
        const command=require(filePath);
        if('data' in command && 'execute' in command){
            commands.push(command.data.toJSON());
            console.log(`✅ Comando actualizado: ${command.data.name}`);
        }
        }
    }

const rest = new REST({ version: '10' }).setToken(token);
(async () => {
  try {
    console.log(`🔄 Registrando ${commands.length} comandos slash...`);
    await rest.put(Routes.applicationGuildCommands(clientId, guildId),{ body: commands });
    console.log('Comandos registrados correctamente.');
    process.exit(0);
  } catch (error) {
    console.error('Error al registrar comandos:', error);
    process.exit(1);
  }
})();


