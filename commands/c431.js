export default {
  name: "c431",
  description: "Auto command c431",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c431")
  }
}
