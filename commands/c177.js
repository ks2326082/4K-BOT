export default {
  name: "c177",
  description: "Auto command c177",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c177")
  }
}
