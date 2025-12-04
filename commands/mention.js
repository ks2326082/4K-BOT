export default {
  name: "mention",
  description: "Menciona varios contactos (demo)",
  exec: async ({ sock, jid, sendText }) => {
    // ejemplo simple: menciona al propio jid
    await sendText(sock, jid, "Mencion demo", [jid]);
  }
}
