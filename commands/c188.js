export default {
  name: "c188",
  description: "Auto command c188",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c188")
  }
}
