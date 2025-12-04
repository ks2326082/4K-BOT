export default {
  name: "c471",
  description: "Auto command c471",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c471")
  }
}
