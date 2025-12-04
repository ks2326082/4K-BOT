export default {
  name: "c006",
  description: "Auto command c006",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c006")
  }
}
