export default {
  name: "c427",
  description: "Auto command c427",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c427")
  }
}
