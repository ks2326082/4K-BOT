export default {
  name: "c183",
  description: "Auto command c183",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c183")
  }
}
