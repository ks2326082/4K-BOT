export default {
  name: "c089",
  description: "Auto command c089",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c089")
  }
}
