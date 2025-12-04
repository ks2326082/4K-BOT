export default {
  name: "c181",
  description: "Auto command c181",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c181")
  }
}
