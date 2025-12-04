export default {
  name: "c450",
  description: "Auto command c450",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c450")
  }
}
