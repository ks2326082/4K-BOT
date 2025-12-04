export default {
  name: "c288",
  description: "Auto command c288",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c288")
  }
}
