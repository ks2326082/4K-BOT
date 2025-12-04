export default {
  name: "c307",
  description: "Auto command c307",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c307")
  }
}
