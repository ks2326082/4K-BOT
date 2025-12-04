export default {
  name: "c258",
  description: "Auto command c258",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c258")
  }
}
