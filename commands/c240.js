export default {
  name: "c240",
  description: "Auto command c240",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c240")
  }
}
