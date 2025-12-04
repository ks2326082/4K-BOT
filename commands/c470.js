export default {
  name: "c470",
  description: "Auto command c470",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c470")
  }
}
