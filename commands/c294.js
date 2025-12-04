export default {
  name: "c294",
  description: "Auto command c294",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c294")
  }
}
