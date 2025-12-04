export default {
  name: "c055",
  description: "Auto command c055",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c055")
  }
}
