export interface Product {
  id: string
  name: string
  category: 'Wall Hanging' | 'Plant Hanger' | 'Table Runner' | 'Bag' | 'Custom'
  price: string
  image: string
  tag?: 'Bestseller' | 'New' | 'Custom Order'
  description: string
  whatsappMessage: string
}

export const WHATSAPP_NUMBER = '919999999999'

export const products: Product[] = [
  {
    id: 'wh-001',
    name: 'Bohemian Arch Wall Hanging',
    category: 'Wall Hanging',
    price: '₹1,899',
    image: 'https://images.unsplash.com/photo-1598198414976-ddb788ec80c1?auto=format&fit=crop&w=600&q=80',
    tag: 'Bestseller',
    description: 'Hand-knotted natural cotton macramé with driftwood rod. 60×90cm.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Bohemian Arch Wall Hanging* — ₹1,899\n\nCould you please share availability and delivery details?",
  },
  {
    id: 'ph-001',
    name: 'Cascading Plant Hanger',
    category: 'Plant Hanger',
    price: '₹699',
    image: 'https://images.unsplash.com/photo-1612360424410-b9e73d32cb28?auto=format&fit=crop&w=600&q=80',
    tag: 'New',
    description: 'Triple-tier plant hanger in jute & cotton. Fits pots up to 20cm.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Cascading Plant Hanger* — ₹699\n\nCould you please share availability and delivery details?",
  },
  {
    id: 'tr-001',
    name: 'Boho Table Runner',
    category: 'Table Runner',
    price: '₹1,199',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
    tag: 'Bestseller',
    description: 'Intricate knotted cotton table runner, 180cm long. Natural undyed cotton.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Boho Table Runner* — ₹1,199\n\nCould you please share availability and delivery details?",
  },
  {
    id: 'bg-001',
    name: 'Macramé Fringe Tote Bag',
    category: 'Bag',
    price: '₹1,499',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
    tag: 'New',
    description: 'Handcrafted cotton macramé tote with fringe details and leather handles.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Macramé Fringe Tote Bag* — ₹1,499\n\nCould you please share availability and delivery details?",
  },
  {
    id: 'wh-002',
    name: 'Geometric Diamond Wall Art',
    category: 'Wall Hanging',
    price: '₹2,299',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80',
    tag: 'Bestseller',
    description: 'Large geometric wall hanging with diamond and chevron patterns. 80×100cm.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Geometric Diamond Wall Art* — ₹2,299\n\nCould you please share availability and delivery details?",
  },
  {
    id: 'cu-001',
    name: 'Feather & Bead Custom Piece',
    category: 'Custom',
    price: '₹2,999+',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80',
    tag: 'Custom Order',
    description: 'Bespoke commission with natural feathers, wooden beads & cotton rope.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'd love to commission a *Custom Macramé Piece with Feathers & Beads*.\n\nCould you walk me through options and pricing?",
  },
  {
    id: 'ph-002',
    name: 'Single Plant Hanger',
    category: 'Plant Hanger',
    price: '₹399',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
    description: 'Simple elegant single-tier plant hanger. Natural jute. For pots up to 15cm.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Single Plant Hanger* — ₹399\n\nCould you please share availability and delivery details?",
  },
  {
    id: 'wh-003',
    name: 'Sunrise Wall Hanging',
    category: 'Wall Hanging',
    price: '₹1,599',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80',
    tag: 'New',
    description: 'Fan-shaped arch wall hanging with warm tassel fringe. 50×70cm.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Sunrise Wall Hanging* — ₹1,599\n\nCould you please share availability and delivery details?",
  },
  {
    id: 'bg-002',
    name: 'Mini Clutch Bag',
    category: 'Bag',
    price: '₹799',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb1?auto=format&fit=crop&w=600&q=80',
    description: 'Compact hand-knotted clutch with cotton tassel zip pull.',
    whatsappMessage:
      "Hi KnotLoop Studio! 👋\n\nI'm interested in ordering:\n*Mini Clutch Bag* — ₹799\n\nCould you please share availability and delivery details?",
  },
]

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
