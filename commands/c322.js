export default {
  name: "c322",
  description: "Auto command c322",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c322")
  }
}
