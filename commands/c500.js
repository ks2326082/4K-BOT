export default {
  name: "c500",
  description: "Auto command c500",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c500")
  }
}
