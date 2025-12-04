export default {
  name: "c463",
  description: "Auto command c463",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c463")
  }
}
