export default {
  name: "c229",
  description: "Auto command c229",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c229")
  }
}
