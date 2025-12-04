export default {
  name: "c374",
  description: "Auto command c374",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c374")
  }
}
