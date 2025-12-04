export default {
  name: "c151",
  description: "Auto command c151",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c151")
  }
}
