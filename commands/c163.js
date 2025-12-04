export default {
  name: "c163",
  description: "Auto command c163",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c163")
  }
}
