export default {
  name: "c261",
  description: "Auto command c261",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c261")
  }
}
