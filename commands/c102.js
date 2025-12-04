export default {
  name: "c102",
  description: "Auto command c102",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c102")
  }
}
