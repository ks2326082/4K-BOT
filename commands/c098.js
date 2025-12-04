export default {
  name: "c098",
  description: "Auto command c098",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c098")
  }
}
