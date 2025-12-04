export default {
  name: "c042",
  description: "Auto command c042",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c042")
  }
}
