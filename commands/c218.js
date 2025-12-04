export default {
  name: "c218",
  description: "Auto command c218",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c218")
  }
}
