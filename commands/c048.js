export default {
  name: "c048",
  description: "Auto command c048",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c048")
  }
}
