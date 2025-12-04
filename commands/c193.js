export default {
  name: "c193",
  description: "Auto command c193",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c193")
  }
}
