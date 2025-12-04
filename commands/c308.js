export default {
  name: "c308",
  description: "Auto command c308",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c308")
  }
}
