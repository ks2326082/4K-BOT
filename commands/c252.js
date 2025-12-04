export default {
  name: "c252",
  description: "Auto command c252",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c252")
  }
}
