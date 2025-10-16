module.exports={
    name:'saludo',
    description:'responde un saludo',
    execute(message,args){
        message.channel.send(`Hola! ${message.author}`)
    }
}