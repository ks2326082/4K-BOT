export default {
  name: "c227",
  description: "Auto command c227",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c227")
  }
}
