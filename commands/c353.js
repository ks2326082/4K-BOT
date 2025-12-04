export default {
  name: "c353",
  description: "Auto command c353",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c353")
  }
}
