export default {
  name: "c491",
  description: "Auto command c491",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c491")
  }
}
