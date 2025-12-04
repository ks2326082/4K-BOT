export default {
  name: "c263",
  description: "Auto command c263",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c263")
  }
}
