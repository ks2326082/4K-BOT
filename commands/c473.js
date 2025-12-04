export default {
  name: "c473",
  description: "Auto command c473",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c473")
  }
}
