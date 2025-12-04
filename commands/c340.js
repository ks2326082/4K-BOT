export default {
  name: "c340",
  description: "Auto command c340",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c340")
  }
}
