export default {
  name: "c176",
  description: "Auto command c176",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c176")
  }
}
