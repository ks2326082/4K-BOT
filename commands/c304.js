export default {
  name: "c304",
  description: "Auto command c304",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c304")
  }
}
