export default {
  name: "c106",
  description: "Auto command c106",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c106")
  }
}
