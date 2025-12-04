export default {
  name: "c347",
  description: "Auto command c347",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c347")
  }
}
