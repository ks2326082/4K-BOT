export default {
  name: "c115",
  description: "Auto command c115",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c115")
  }
}
