export default {
  name: "c082",
  description: "Auto command c082",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c082")
  }
}
