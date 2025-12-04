export default {
  name: "c377",
  description: "Auto command c377",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c377")
  }
}
