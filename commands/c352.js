export default {
  name: "c352",
  description: "Auto command c352",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c352")
  }
}
