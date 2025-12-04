export default {
  name: "c429",
  description: "Auto command c429",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c429")
  }
}
