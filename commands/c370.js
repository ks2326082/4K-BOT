export default {
  name: "c370",
  description: "Auto command c370",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c370")
  }
}
