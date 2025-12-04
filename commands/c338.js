export default {
  name: "c338",
  description: "Auto command c338",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c338")
  }
}
