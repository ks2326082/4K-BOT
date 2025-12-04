export default {
  name: "c285",
  description: "Auto command c285",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c285")
  }
}
