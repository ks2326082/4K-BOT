export default {
  name: "c314",
  description: "Auto command c314",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c314")
  }
}
