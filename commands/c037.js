export default {
  name: "c037",
  description: "Auto command c037",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c037")
  }
}
