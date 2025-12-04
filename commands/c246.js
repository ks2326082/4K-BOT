export default {
  name: "c246",
  description: "Auto command c246",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c246")
  }
}
