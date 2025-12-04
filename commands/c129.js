export default {
  name: "c129",
  description: "Auto command c129",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c129")
  }
}
