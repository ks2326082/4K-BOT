export default {
  name: "c187",
  description: "Auto command c187",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c187")
  }
}
