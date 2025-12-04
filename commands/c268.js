export default {
  name: "c268",
  description: "Auto command c268",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c268")
  }
}
