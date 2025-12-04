export default {
  name: "c224",
  description: "Auto command c224",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c224")
  }
}
