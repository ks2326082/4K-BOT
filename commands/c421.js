export default {
  name: "c421",
  description: "Auto command c421",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c421")
  }
}
