export default {
  name: "c099",
  description: "Auto command c099",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c099")
  }
}
