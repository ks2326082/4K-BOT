export default {
  name: "c138",
  description: "Auto command c138",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c138")
  }
}
