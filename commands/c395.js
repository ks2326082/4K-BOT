export default {
  name: "c395",
  description: "Auto command c395",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c395")
  }
}
