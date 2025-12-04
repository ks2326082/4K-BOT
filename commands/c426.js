export default {
  name: "c426",
  description: "Auto command c426",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c426")
  }
}
