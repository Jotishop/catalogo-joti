export const WHATSAPP_CONFIG = {
  // Número comercial oficial da JOTI.style (preservado)
  number: '554797065134',
  displayNumber: '(47) 9706-5134',
  formattedFull: '+55 47 9706-5134',
  neighborhood: 'São Vicente',
  city: 'Itajaí - SC',
  fullLocation: 'São Vicente, Itajaí - SC, Brasil',
  serviceHours: 'Segunda a sexta-feira, das 9h às 20h',
  coverage: 'Atendimento e envio para todo o Brasil',
  averageLeadTime: 'Prazo médio de 5 dias de produção (sujeito à confirmação conforme pedido e disponibilidade)',
  instagram: '@joti.style',
  instagramUrl: 'https://instagram.com/joti.style',
  email: 'jotivendas@gmail.com',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ||
    'Olá! Gostaria de solicitar um orçamento de camisetas personalizadas para uniformização da minha empresa.';
  const cleanNumber = WHATSAPP_CONFIG.number.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
