export default {
  name: "c468",
  description: "Auto command c468",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c468")
  }
}
