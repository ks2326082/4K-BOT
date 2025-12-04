export default {
  name: "c069",
  description: "Auto command c069",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c069")
  }
}
