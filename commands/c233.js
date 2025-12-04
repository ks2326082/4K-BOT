export default {
  name: "c233",
  description: "Auto command c233",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c233")
  }
}
