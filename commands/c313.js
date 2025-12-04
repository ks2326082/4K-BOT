export default {
  name: "c313",
  description: "Auto command c313",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c313")
  }
}
