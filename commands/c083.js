export default {
  name: "c083",
  description: "Auto command c083",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c083")
  }
}
