export default {
  name: "c160",
  description: "Auto command c160",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c160")
  }
}
