export default {
  name: "c085",
  description: "Auto command c085",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c085")
  }
}
