export default {
  name: "c309",
  description: "Auto command c309",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c309")
  }
}
