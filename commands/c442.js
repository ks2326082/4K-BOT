export default {
  name: "c442",
  description: "Auto command c442",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c442")
  }
}
