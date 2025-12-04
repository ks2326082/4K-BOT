export default {
  name: "c492",
  description: "Auto command c492",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c492")
  }
}
