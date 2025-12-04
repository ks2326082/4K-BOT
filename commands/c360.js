export default {
  name: "c360",
  description: "Auto command c360",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c360")
  }
}
