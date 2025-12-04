export default {
  name: "c367",
  description: "Auto command c367",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c367")
  }
}
