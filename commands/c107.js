export default {
  name: "c107",
  description: "Auto command c107",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c107")
  }
}
