export default {
  name: "c350",
  description: "Auto command c350",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c350")
  }
}
