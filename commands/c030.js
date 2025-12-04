export default {
  name: "c030",
  description: "Auto command c030",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c030")
  }
}
