export default {
  name: "c254",
  description: "Auto command c254",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c254")
  }
}
