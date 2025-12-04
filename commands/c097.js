export default {
  name: "c097",
  description: "Auto command c097",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c097")
  }
}
