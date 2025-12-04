export default {
  name: "c126",
  description: "Auto command c126",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c126")
  }
}
