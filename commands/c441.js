export default {
  name: "c441",
  description: "Auto command c441",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c441")
  }
}
