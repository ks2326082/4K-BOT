export default {
  name: "c349",
  description: "Auto command c349",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c349")
  }
}
