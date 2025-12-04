export default {
  name: "c300",
  description: "Auto command c300",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c300")
  }
}
