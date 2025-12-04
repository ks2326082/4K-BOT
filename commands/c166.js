export default {
  name: "c166",
  description: "Auto command c166",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c166")
  }
}
