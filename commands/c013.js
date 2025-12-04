export default {
  name: "c013",
  description: "Auto command c013",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c013")
  }
}
