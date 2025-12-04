export default {
  name: "c044",
  description: "Auto command c044",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c044")
  }
}
