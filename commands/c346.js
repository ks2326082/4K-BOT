export default {
  name: "c346",
  description: "Auto command c346",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c346")
  }
}
