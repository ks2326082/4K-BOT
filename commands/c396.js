export default {
  name: "c396",
  description: "Auto command c396",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c396")
  }
}
