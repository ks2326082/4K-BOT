export default {
  name: "c197",
  description: "Auto command c197",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c197")
  }
}
