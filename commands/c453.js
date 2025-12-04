export default {
  name: "c453",
  description: "Auto command c453",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c453")
  }
}
