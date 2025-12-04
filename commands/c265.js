export default {
  name: "c265",
  description: "Auto command c265",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c265")
  }
}
