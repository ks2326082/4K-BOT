export default {
  name: "c365",
  description: "Auto command c365",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c365")
  }
}
