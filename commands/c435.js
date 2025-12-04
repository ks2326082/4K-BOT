export default {
  name: "c435",
  description: "Auto command c435",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c435")
  }
}
