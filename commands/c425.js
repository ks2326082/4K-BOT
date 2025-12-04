export default {
  name: "c425",
  description: "Auto command c425",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c425")
  }
}
