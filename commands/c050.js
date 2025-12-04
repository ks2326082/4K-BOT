export default {
  name: "c050",
  description: "Auto command c050",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c050")
  }
}
