export default {
  name: "c196",
  description: "Auto command c196",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c196")
  }
}
