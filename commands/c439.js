export default {
  name: "c439",
  description: "Auto command c439",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c439")
  }
}
