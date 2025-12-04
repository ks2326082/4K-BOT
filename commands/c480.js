export default {
  name: "c480",
  description: "Auto command c480",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c480")
  }
}
