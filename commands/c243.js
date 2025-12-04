export default {
  name: "c243",
  description: "Auto command c243",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c243")
  }
}
