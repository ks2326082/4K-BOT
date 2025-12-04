export default {
  name: "c373",
  description: "Auto command c373",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c373")
  }
}
