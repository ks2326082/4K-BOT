export default {
  name: "c087",
  description: "Auto command c087",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c087")
  }
}
