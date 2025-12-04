export default {
  name: "c234",
  description: "Auto command c234",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c234")
  }
}
