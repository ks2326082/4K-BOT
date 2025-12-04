export default {
  name: "c031",
  description: "Auto command c031",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c031")
  }
}
