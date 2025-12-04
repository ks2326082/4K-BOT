export default {
  name: "c311",
  description: "Auto command c311",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c311")
  }
}
