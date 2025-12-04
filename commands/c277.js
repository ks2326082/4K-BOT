export default {
  name: "c277",
  description: "Auto command c277",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c277")
  }
}
