export default {
  name: "c012",
  description: "Auto command c012",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c012")
  }
}
