export default {
  name: "c382",
  description: "Auto command c382",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c382")
  }
}
