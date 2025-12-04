export default {
  name: "c036",
  description: "Auto command c036",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c036")
  }
}
