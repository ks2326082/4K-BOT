export default {
  name: "c131",
  description: "Auto command c131",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c131")
  }
}
