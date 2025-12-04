export default {
  name: "c312",
  description: "Auto command c312",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c312")
  }
}
