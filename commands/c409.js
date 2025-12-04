export default {
  name: "c409",
  description: "Auto command c409",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c409")
  }
}
