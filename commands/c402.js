export default {
  name: "c402",
  description: "Auto command c402",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c402")
  }
}
