export default {
  name: "c446",
  description: "Auto command c446",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c446")
  }
}
