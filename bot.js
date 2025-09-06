
const { Client, GatewayIntentBits, Partials } = require('discord.js');
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ],
    partials: [Partials.Channel]
});

// CONFIG - example token only
const config = {
    token: 'MTQxMzg3NTQ3NjU5MzYzOTQyNg.Gg_VSo.FnurEXAL0Ap6Pnkkr0r0unR-vuLVl2tvsORYRg', 
    ssuRoleId: '1413883478415769780',
    ssuChannelId: '1413883304855212153',
    applicationsChannelId: '1413883243043754035'
};

client.once('ready', () => console.log(`${client.user.tag} is online!`));

client.on('messageCreate', message => {
    if (message.content.toLowerCase() === '!ssu') {
        const channel = message.guild.channels.cache.get(config.ssuChannelId);
        const role = message.guild.roles.cache.get(config.ssuRoleId);
        if (channel && role) channel.send(`${role} 🚨 SSU is happening now!`);
    }
    if (message.content.toLowerCase() === '!serverfull') {
        const channel = message.guild.channels.cache.get(config.ssuChannelId);
        const role = message.guild.roles.cache.get(config.ssuRoleId);
        if (channel && role) channel.send(`${role} ⚠️ The server is full!`);
    }
});

client.on('messageCreate', async message => {
    if (message.content.toLowerCase() === '!apply') {
        try {
            await message.author.send("Welcome! Please answer the following questions:");
            const questions = ["1. Your in-game name?", "2. Your age?", "3. Why should we accept you?"];
            const answers = [];
            let index = 0;
            const collector = message.author.dmChannel.createMessageCollector({
                filter: m => m.author.id === message.author.id,
                time: 600000
            });
            message.author.send(questions[index]);
            collector.on('collect', m => {
                answers.push(m.content);
                index++;
                if (index < questions.length) {
                    message.author.send(questions[index]);
                } else {
                    collector.stop();
                    message.author.send("✅ Your application has been submitted!");
                    const appChannel = message.guild.channels.cache.get(config.applicationsChannelId);
                    if (appChannel) {
                        appChannel.send(`**New Application from <@${message.author.id}>**\n**Answers:**\n1. ${answers[0]}\n2. ${answers[1]}\n3. ${answers[2]}`);
                    }
                }
            });
        } catch {
            message.reply("⚠️ I couldn't DM you. Please make sure your DMs are open.");
        }
    }
});

client.on('messageCreate', message => {
    if (message.content.toLowerCase().startsWith('!appeal')) {
        const reason = message.content.split(' ').slice(1).join(' ');
        if (!reason) return message.reply("⚠️ Please provide a reason for your appeal.");
        const appChannel = message.guild.channels.cache.get(config.applicationsChannelId);
        if (appChannel) {
            appChannel.send(`📩 **New Appeal from <@${message.author.id}>**\nReason: ${reason}`);
            message.reply("✅ Your appeal has been submitted!");
        }
    }
});

client.login(config.token);
