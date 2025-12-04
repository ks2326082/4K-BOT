export default {
  name: "c235",
  description: "Auto command c235",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c235")
  }
}
