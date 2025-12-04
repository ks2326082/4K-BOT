export default {
  name: "c113",
  description: "Auto command c113",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c113")
  }
}
