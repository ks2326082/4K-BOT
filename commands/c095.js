export default {
  name: "c095",
  description: "Auto command c095",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c095")
  }
}
