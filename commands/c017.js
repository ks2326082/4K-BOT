export default {
  name: "c017",
  description: "Auto command c017",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c017")
  }
}
