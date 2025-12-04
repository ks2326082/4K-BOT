export default {
  name: "c278",
  description: "Auto command c278",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c278")
  }
}
