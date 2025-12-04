export default {
  name: "c318",
  description: "Auto command c318",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c318")
  }
}
