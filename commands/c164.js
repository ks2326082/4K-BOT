export default {
  name: "c164",
  description: "Auto command c164",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c164")
  }
}
