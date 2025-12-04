export default {
  name: "c137",
  description: "Auto command c137",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c137")
  }
}
