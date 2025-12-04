export default {
  name: "c342",
  description: "Auto command c342",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c342")
  }
}
