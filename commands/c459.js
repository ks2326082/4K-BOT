export default {
  name: "c459",
  description: "Auto command c459",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c459")
  }
}
