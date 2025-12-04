export default {
  name: "c010",
  description: "Auto command c010",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c010")
  }
}
