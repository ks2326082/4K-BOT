export default {
  name: "c279",
  description: "Auto command c279",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c279")
  }
}
