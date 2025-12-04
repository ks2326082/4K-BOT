export default {
  name: "c109",
  description: "Auto command c109",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c109")
  }
}
