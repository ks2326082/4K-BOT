export default {
  name: "c339",
  description: "Auto command c339",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c339")
  }
}
