export default {
  name: "c378",
  description: "Auto command c378",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c378")
  }
}
