export default {
  name: "c217",
  description: "Auto command c217",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c217")
  }
}
