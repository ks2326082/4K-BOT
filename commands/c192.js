export default {
  name: "c192",
  description: "Auto command c192",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c192")
  }
}
