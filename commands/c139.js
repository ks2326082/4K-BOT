export default {
  name: "c139",
  description: "Auto command c139",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c139")
  }
}
