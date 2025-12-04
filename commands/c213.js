export default {
  name: "c213",
  description: "Auto command c213",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c213")
  }
}
