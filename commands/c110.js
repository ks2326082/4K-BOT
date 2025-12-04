export default {
  name: "c110",
  description: "Auto command c110",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c110")
  }
}
