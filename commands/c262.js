export default {
  name: "c262",
  description: "Auto command c262",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c262")
  }
}
