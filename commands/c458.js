export default {
  name: "c458",
  description: "Auto command c458",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c458")
  }
}
