export default {
  name: "c315",
  description: "Auto command c315",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c315")
  }
}
