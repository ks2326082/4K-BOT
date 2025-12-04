export default {
  name: "c237",
  description: "Auto command c237",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c237")
  }
}
