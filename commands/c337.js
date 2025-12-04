export default {
  name: "c337",
  description: "Auto command c337",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c337")
  }
}
