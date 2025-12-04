export default {
  name: "c335",
  description: "Auto command c335",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c335")
  }
}
