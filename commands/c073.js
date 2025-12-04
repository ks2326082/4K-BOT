export default {
  name: "c073",
  description: "Auto command c073",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c073")
  }
}
