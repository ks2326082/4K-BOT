export default {
  name: "c034",
  description: "Auto command c034",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c034")
  }
}
