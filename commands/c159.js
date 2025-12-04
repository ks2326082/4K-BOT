export default {
  name: "c159",
  description: "Auto command c159",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c159")
  }
}
