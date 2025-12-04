export default {
  name: "c497",
  description: "Auto command c497",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c497")
  }
}
