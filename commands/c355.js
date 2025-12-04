export default {
  name: "c355",
  description: "Auto command c355",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c355")
  }
}
