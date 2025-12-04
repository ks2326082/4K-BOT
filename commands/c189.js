export default {
  name: "c189",
  description: "Auto command c189",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c189")
  }
}
