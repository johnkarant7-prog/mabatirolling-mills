import { companyName, whatsapp } from './contact'

type OrderDetails = { name: string; phone: string; email: string; location: string; notes: string }
type OrderItem = { name: string; quantity: number }

export function orderWhatsAppLink(details: OrderDetails, items: OrderItem[], reference?: string) {
  return whatsapp([
    `Hello ${companyName}, please quote for my order request.`,
    reference && `Request reference: ${reference}`,
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    details.email && `Email: ${details.email}`,
    `Delivery location: ${details.location}`,
    items.length > 0 && `Materials:\n${items.map(item => `- ${item.quantity} × ${item.name}`).join('\n')}`,
    details.notes && `Order details: ${details.notes}`,
    'Please confirm specifications, availability, final price and delivery.',
  ].filter(Boolean).join('\n'))
}
