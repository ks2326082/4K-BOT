export default {
  name: "c448",
  description: "Auto command c448",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c448")
  }
}
