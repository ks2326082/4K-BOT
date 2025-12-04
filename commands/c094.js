export default {
  name: "c094",
  description: "Auto command c094",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c094")
  }
}
