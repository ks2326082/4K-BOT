export default {
  name: "c239",
  description: "Auto command c239",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c239")
  }
}
