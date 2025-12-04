export default {
  name: "c417",
  description: "Auto command c417",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c417")
  }
}
