export default {
  name: "c274",
  description: "Auto command c274",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c274")
  }
}
