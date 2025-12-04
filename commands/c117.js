export default {
  name: "c117",
  description: "Auto command c117",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c117")
  }
}
