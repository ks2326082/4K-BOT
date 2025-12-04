export default {
  name: "c172",
  description: "Auto command c172",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c172")
  }
}
