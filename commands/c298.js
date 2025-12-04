export default {
  name: "c298",
  description: "Auto command c298",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c298")
  }
}
