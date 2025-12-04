export default {
    name: "ping",
    exec: async ({ sendText, jid }) => {
        await sendText(jid, "🏓 Pong! 4K BOT Activo 🔥")
    }
}
