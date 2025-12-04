export default {
  name: "c185",
  description: "Auto command c185",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c185")
  }
}
