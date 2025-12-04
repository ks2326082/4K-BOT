export default {
  name: "c320",
  description: "Auto command c320",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c320")
  }
}
