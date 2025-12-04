export default {
  name: "c266",
  description: "Auto command c266",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c266")
  }
}
