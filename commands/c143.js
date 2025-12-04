export default {
  name: "c143",
  description: "Auto command c143",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c143")
  }
}
