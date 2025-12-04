export default {
  name: "c194",
  description: "Auto command c194",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c194")
  }
}
