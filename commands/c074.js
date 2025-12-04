export default {
  name: "c074",
  description: "Auto command c074",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c074")
  }
}
