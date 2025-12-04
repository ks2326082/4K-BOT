export default {
  name: "c436",
  description: "Auto command c436",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c436")
  }
}
