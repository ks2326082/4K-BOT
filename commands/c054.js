export default {
  name: "c054",
  description: "Auto command c054",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c054")
  }
}
