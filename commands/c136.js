export default {
  name: "c136",
  description: "Auto command c136",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c136")
  }
}
