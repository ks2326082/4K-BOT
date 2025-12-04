export default {
  name: "c216",
  description: "Auto command c216",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c216")
  }
}
