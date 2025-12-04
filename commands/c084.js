export default {
  name: "c084",
  description: "Auto command c084",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c084")
  }
}
