export default {
  name: "c019",
  description: "Auto command c019",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c019")
  }
}
