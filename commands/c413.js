export default {
  name: "c413",
  description: "Auto command c413",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c413")
  }
}
