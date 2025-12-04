export default {
  name: "c144",
  description: "Auto command c144",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c144")
  }
}
