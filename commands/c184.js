export default {
  name: "c184",
  description: "Auto command c184",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c184")
  }
}
