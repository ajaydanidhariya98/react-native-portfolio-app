export const whatsAppPhoneNumber = '15551234567';

export function getWhatsAppUrl(projectTitle?: string) {
  const message = projectTitle
    ? `Hi, I would like to discuss the ${projectTitle} portfolio project.`
    : 'Hi, I would like to discuss a React Native project.';

  return `https://wa.me/${whatsAppPhoneNumber}?text=${encodeURIComponent(
    message,
  )}`;
}
