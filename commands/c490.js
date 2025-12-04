export default {
  name: "c490",
  description: "Auto command c490",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c490")
  }
}
