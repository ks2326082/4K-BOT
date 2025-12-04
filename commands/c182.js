export default {
  name: "c182",
  description: "Auto command c182",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c182")
  }
}
