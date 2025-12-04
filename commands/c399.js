export default {
  name: "c399",
  description: "Auto command c399",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c399")
  }
}
