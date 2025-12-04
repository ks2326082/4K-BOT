export default {
  name: "c299",
  description: "Auto command c299",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c299")
  }
}
