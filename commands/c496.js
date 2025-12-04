export default {
  name: "c496",
  description: "Auto command c496",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c496")
  }
}
