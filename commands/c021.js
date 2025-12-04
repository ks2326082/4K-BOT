export default {
  name: "c021",
  description: "Auto command c021",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c021")
  }
}
