export default {
  name: "c230",
  description: "Auto command c230",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c230")
  }
}
