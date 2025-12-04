export default {
  name: "c205",
  description: "Auto command c205",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c205")
  }
}
