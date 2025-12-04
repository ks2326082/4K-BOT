export default {
  name: "c214",
  description: "Auto command c214",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c214")
  }
}
