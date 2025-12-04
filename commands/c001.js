export default {
  name: "c001",
  description: "Auto command c001",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c001")
  }
}
