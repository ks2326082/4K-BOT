export default {
  name: "c035",
  description: "Auto command c035",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c035")
  }
}
