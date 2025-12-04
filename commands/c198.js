export default {
  name: "c198",
  description: "Auto command c198",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c198")
  }
}
