export default {
  name: "c452",
  description: "Auto command c452",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c452")
  }
}
