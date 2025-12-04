export default {
  name: "c167",
  description: "Auto command c167",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c167")
  }
}
