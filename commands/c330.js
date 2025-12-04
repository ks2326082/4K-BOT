export default {
  name: "c330",
  description: "Auto command c330",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c330")
  }
}
