export default {
  name: "c056",
  description: "Auto command c056",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c056")
  }
}
