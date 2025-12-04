export default {
  name: "c269",
  description: "Auto command c269",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c269")
  }
}
