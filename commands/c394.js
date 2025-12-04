export default {
  name: "c394",
  description: "Auto command c394",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c394")
  }
}
