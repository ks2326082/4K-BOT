export default {
  name: "c169",
  description: "Auto command c169",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c169")
  }
}
