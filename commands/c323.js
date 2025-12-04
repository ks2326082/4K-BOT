export default {
  name: "c323",
  description: "Auto command c323",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c323")
  }
}
