export default {
  name: "c002",
  description: "Auto command c002",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c002")
  }
}
