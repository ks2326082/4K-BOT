export default {
  name: "c401",
  description: "Auto command c401",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c401")
  }
}
