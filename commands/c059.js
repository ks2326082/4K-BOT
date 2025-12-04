export default {
  name: "c059",
  description: "Auto command c059",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c059")
  }
}
