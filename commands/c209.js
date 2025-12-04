export default {
  name: "c209",
  description: "Auto command c209",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c209")
  }
}
