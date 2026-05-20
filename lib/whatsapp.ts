export const WHATSAPP_NUMBER = '919999999999' // Replace with real number

export function buildWhatsAppURL(productName: string, price: string): string {
  const message = `Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*${productName}* — ${price}\n\nCould you please share availability and delivery details?`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_GENERAL_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hi KnotLoop Studio! 👋 I found you online and would love to know more about your handcrafted macramé pieces!'
)}`
