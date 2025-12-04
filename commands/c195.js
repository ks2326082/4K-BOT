export default {
  name: "c195",
  description: "Auto command c195",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c195")
  }
}
