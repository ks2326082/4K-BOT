export default {
  name: "c027",
  description: "Auto command c027",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c027")
  }
}
