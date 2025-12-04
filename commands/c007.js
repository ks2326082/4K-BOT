export default {
  name: "c007",
  description: "Auto command c007",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c007")
  }
}
