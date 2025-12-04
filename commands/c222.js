export default {
  name: "c222",
  description: "Auto command c222",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c222")
  }
}
