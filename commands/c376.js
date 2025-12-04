export default {
  name: "c376",
  description: "Auto command c376",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c376")
  }
}
