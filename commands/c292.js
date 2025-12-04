export default {
  name: "c292",
  description: "Auto command c292",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c292")
  }
}
