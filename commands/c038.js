export default {
  name: "c038",
  description: "Auto command c038",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c038")
  }
}
