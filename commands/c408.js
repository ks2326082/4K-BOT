export default {
  name: "c408",
  description: "Auto command c408",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c408")
  }
}
