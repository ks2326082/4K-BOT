export default {
  name: "c284",
  description: "Auto command c284",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c284")
  }
}
