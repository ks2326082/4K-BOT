export default {
  name: "c407",
  description: "Auto command c407",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c407")
  }
}
