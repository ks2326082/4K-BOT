export default {
  name: "c487",
  description: "Auto command c487",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c487")
  }
}
