export default {
  name: "c329",
  description: "Auto command c329",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c329")
  }
}
