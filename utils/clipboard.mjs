export async function copyText(clipboard, text) {
  try {
    await clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
