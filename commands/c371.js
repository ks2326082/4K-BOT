export default {
  name: "c371",
  description: "Auto command c371",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c371")
  }
}
