export default {
  name: "c028",
  description: "Auto command c028",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c028")
  }
}
