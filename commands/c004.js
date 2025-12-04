export default {
  name: "c004",
  description: "Auto command c004",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c004")
  }
}
