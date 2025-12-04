export default {
  name: "c287",
  description: "Auto command c287",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c287")
  }
}
