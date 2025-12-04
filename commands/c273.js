export default {
  name: "c273",
  description: "Auto command c273",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c273")
  }
}
