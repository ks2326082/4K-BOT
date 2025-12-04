export default {
  name: "c228",
  description: "Auto command c228",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c228")
  }
}
