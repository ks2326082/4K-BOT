export default {
  name: "c122",
  description: "Auto command c122",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c122")
  }
}
