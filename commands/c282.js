export default {
  name: "c282",
  description: "Auto command c282",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c282")
  }
}
