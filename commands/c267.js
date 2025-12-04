export default {
  name: "c267",
  description: "Auto command c267",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c267")
  }
}
