export default {
  name: "c465",
  description: "Auto command c465",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c465")
  }
}
