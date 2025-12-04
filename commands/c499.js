export default {
  name: "c499",
  description: "Auto command c499",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c499")
  }
}
