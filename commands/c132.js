export default {
  name: "c132",
  description: "Auto command c132",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c132")
  }
}
