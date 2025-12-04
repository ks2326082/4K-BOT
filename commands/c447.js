export default {
  name: "c447",
  description: "Auto command c447",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c447")
  }
}
