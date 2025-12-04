export default {
  name: "c249",
  description: "Auto command c249",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c249")
  }
}
