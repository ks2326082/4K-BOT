export default {
  name: "c495",
  description: "Auto command c495",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c495")
  }
}
