export default {
  name: "c112",
  description: "Auto command c112",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c112")
  }
}
