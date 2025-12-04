export default {
  name: "c111",
  description: "Auto command c111",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c111")
  }
}
