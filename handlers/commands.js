const {readdirSync} =require('node:fs');
const {join} =require('node:path');

module.exports=(client)=>{

    const commandPath=join(__dirname,'../commands');
    const commandFolders=readdirSync(commandPath);
    for(const folder of commandFolders){
        const folderPath=join(commandPath,folder);
        const folderFiles=readdirSync(folderPath).filter(file=>file.endsWith('.js'));
        for(const file of folderFiles){
            const filePath=join(folderPath,file)
            const command=require(filePath);
            if('data' in command && 'execute' in command){
                client.commands.set(command.data.name,command)
                console.log(`✅ Comando Slash cargado: ${command.data.name}`);
            } else if('name' in command && 'execute' in command){
                client.commands.set(command.name,command);    
                console.log(`✅ Comando Text cargado: ${command.name}`);
            } else{
                console.log(`Comando invalido en ${filePath}`);
            }
        }
    }

}