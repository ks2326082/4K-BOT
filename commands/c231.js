export default {
  name: "c231",
  description: "Auto command c231",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c231")
  }
}
