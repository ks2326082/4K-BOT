export default {
  name: "c190",
  description: "Auto command c190",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c190")
  }
}
