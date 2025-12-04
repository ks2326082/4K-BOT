export default {
  name: "c124",
  description: "Auto command c124",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c124")
  }
}
