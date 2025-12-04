export default {
  name: "c472",
  description: "Auto command c472",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c472")
  }
}
