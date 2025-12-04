export default {
  name: "c092",
  description: "Auto command c092",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c092")
  }
}
