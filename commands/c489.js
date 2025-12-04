export default {
  name: "c489",
  description: "Auto command c489",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c489")
  }
}
