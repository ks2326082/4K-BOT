export default {
  name: "c158",
  description: "Auto command c158",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c158")
  }
}
