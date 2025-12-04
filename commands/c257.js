export default {
  name: "c257",
  description: "Auto command c257",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c257")
  }
}
