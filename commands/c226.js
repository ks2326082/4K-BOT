export default {
  name: "c226",
  description: "Auto command c226",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c226")
  }
}
