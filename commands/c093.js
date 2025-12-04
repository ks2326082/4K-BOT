export default {
  name: "c093",
  description: "Auto command c093",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c093")
  }
}
