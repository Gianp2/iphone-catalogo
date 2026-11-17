import { IPhoneProduct } from '../types/iphone';

export const STORE_CONFIG = {
  brandWordmark: 'Arista',
  brandFullName: 'Arista Mobile',
  tagline: 'Especialistas en iPhones nuevos y seminuevos seleccionados.',
  // Número configurable para consultas por WhatsApp (formato internacional sin '+' ni espacios)
  whatsappNumber: '5491155550199',
  whatsappDisplay: '+54 9 11 5555-0199',
  instagramHandle: '@aristamobile.demo',
  instagramUrl: 'https://instagram.com',
  email: 'contacto@aristamobile.demo',
  currency: 'USD',
  isDemoCatalog: true,
} as const;

export function buildWhatsAppProductUrl(product: IPhoneProduct): string {
  const batteryText =
    product.condition === 'Nuevo'
      ? 'nuevo con 100% de batería'
      : `con ${product.batteryHealth}% de batería`;

  const message = `Hola, ¿cómo estás? Quería consultar por el ${product.model} de ${product.storage}, color ${product.color}, ${batteryText}. ¿Lo tenés disponible?`;
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const message =
    customMessage ??
    'Hola, ¿cómo estás? Quería hacer una consulta sobre los iPhones disponibles en el catálogo.';
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPriceUSD(price: number): string {
  return `USD ${price.toLocaleString('es-AR')}`;
}
