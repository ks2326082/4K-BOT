export default {
  name: "c398",
  description: "Auto command c398",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c398")
  }
}
