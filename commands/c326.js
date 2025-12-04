export default {
  name: "c326",
  description: "Auto command c326",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c326")
  }
}
