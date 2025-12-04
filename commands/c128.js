export default {
  name: "c128",
  description: "Auto command c128",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c128")
  }
}
