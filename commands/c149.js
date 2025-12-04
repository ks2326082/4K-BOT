export default {
  name: "c149",
  description: "Auto command c149",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c149")
  }
}
