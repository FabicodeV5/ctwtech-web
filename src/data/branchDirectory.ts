import type { Locale } from '../i18n/translations';
import { OFFICIAL_CONTACTS } from '../services/formDelivery';

export interface BranchInfo {
  id: 'hq' | 'mall';
  name: string;
  address: string;
  phone: string;
  hours: string;
}

export interface BranchDirectoryLocale {
  branchesTitle: string;
  branches: [BranchInfo, BranchInfo];
  directLinesLabel: string;
  storeTextLabel: string;
  whatsappLabel: string;
  usLineLabel: string;
  hotlineBannerLabel: string;
  sendingLabel: string;
  deliveryErrorLabel: string;
  emailFallbackCta: string;
  whatsappFallbackCta: string;
  manualDispatchTitle: string;
  manualDispatchBody: string;
  speakUpManualTitle: string;
  speakUpManualBody: string;
  speakUpErrorLabel: string;
}

export const BRANCH_DIRECTORY: Record<Locale, BranchDirectoryLocale> = {
  en: {
    branchesTitle: 'Georgetown Headquarters & Mall Branch',
    branches: [
      { id: 'hq', name: 'Mandela Avenue Headquarters', address: OFFICIAL_CONTACTS.hqAddress, phone: OFFICIAL_CONTACTS.hqPhone, hours: 'Mon – Fri: 08:00 – 16:30' },
      { id: 'mall', name: 'Amazonia Mall Location', address: OFFICIAL_CONTACTS.mallAddress, phone: OFFICIAL_CONTACTS.mallPhone, hours: 'Mon – Sat: 10:00 AM – 8:00 PM · Sun: until 8:00 PM' },
    ],
    directLinesLabel: 'Store, WhatsApp & International Lines',
    storeTextLabel: 'Store / Text',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'US / Intl',
    hotlineBannerLabel: 'Direct Ethics & Values Hotline',
    sendingLabel: 'Sending...',
    deliveryErrorLabel: 'Could not reach the server. Your inquiry was not sent yet — use WhatsApp or Email below.',
    emailFallbackCta: 'Open in Email',
    whatsappFallbackCta: 'Send via WhatsApp',
    manualDispatchTitle: 'Ready to Send — Select Your Direct Channel',
    manualDispatchBody: 'Automated web dispatch is not enabled on this environment. Choose WhatsApp or Email below to send your prepared inquiry directly to our Georgetown team.',
    speakUpManualTitle: 'Direct Submission Required',
    speakUpManualBody: 'Online portal dispatch is not currently connected to a server, so nothing was transmitted automatically. Please call the confidential hotline (+592 622-1061) or send via Email below.',
    speakUpErrorLabel: 'Transmission failed — your report was NOT received. Please retry or call +592 622-1061 directly.',
  },
  es: {
    branchesTitle: 'Sede Central Georgetown y Sucursal en Mall',
    branches: [
      { id: 'hq', name: 'Sede Central Mandela Avenue', address: OFFICIAL_CONTACTS.hqAddress, phone: OFFICIAL_CONTACTS.hqPhone, hours: 'Lun – Vie: 08:00 – 16:30' },
      { id: 'mall', name: 'Sucursal Amazonia Mall', address: OFFICIAL_CONTACTS.mallAddress, phone: OFFICIAL_CONTACTS.mallPhone, hours: 'Lun – Sáb: 10:00 AM – 8:00 PM · Dom: hasta 8:00 PM' },
    ],
    directLinesLabel: 'Tienda, WhatsApp y Línea Internacional',
    storeTextLabel: 'Tienda / SMS',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'EE. UU. / Intl',
    hotlineBannerLabel: 'Línea Directa de Ética y Valores',
    sendingLabel: 'Enviando...',
    deliveryErrorLabel: 'No se pudo conectar al servidor. Su solicitud aún no se envió — use WhatsApp o Correo abajo.',
    emailFallbackCta: 'Enviar por Correo',
    whatsappFallbackCta: 'Enviar por WhatsApp',
    manualDispatchTitle: 'Listo para Enviar — Elija su Canal Directo',
    manualDispatchBody: 'El envío automático web no está habilitado en este entorno. Use WhatsApp o Correo abajo para enviar su consulta preparada directamente a nuestro equipo en Georgetown.',
    speakUpManualTitle: 'Se Requiere Envío Directo',
    speakUpManualBody: 'El portal web aún no está conectado a un servidor, por lo que su reporte no fue enviado automáticamente. Llame a la línea confidencial (+592 622-1061) o envíelo por Correo abajo.',
    speakUpErrorLabel: 'Error de transmisión — su reporte NO fue recibido. Intente de nuevo o llame al +592 622-1061.',
  },
  fr: {
    branchesTitle: 'Siège de Georgetown & Boutique Amazonia Mall',
    branches: [
      { id: 'hq', name: 'Siège Mandela Avenue', address: OFFICIAL_CONTACTS.hqAddress, phone: OFFICIAL_CONTACTS.hqPhone, hours: 'Lun – Ven : 08h00 – 16h30' },
      { id: 'mall', name: 'Boutique Amazonia Mall', address: OFFICIAL_CONTACTS.mallAddress, phone: OFFICIAL_CONTACTS.mallPhone, hours: 'Lun – Sam : 10h00 – 20h00 · Dim : jusqu’à 20h00' },
    ],
    directLinesLabel: 'Boutique, WhatsApp & Ligne Internationale',
    storeTextLabel: 'Boutique / SMS',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'US / Intl',
    hotlineBannerLabel: 'Ligne Directe Éthique & Valeurs',
    sendingLabel: 'Envoi en cours...',
    deliveryErrorLabel: 'Serveur indisponible. Votre demande n’a pas encore été envoyée — utilisez WhatsApp ou Email.',
    emailFallbackCta: 'Envoyer par Email',
    whatsappFallbackCta: 'Envoyer sur WhatsApp',
    manualDispatchTitle: 'Prêt à Envoyer — Choisissez un Canal Direct',
    manualDispatchBody: 'L’envoi automatique n’est pas activé ici. Cliquez sur WhatsApp ou Email ci-dessous pour transmettre votre demande directement à Georgetown.',
    speakUpManualTitle: 'Transmission Directe Requise',
    speakUpManualBody: 'Le portail en ligne n’est pas connecté à un serveur ; rien n’a été transmis automatiquement. Appelez la ligne confidentielle (+592 622-1061) ou utilisez l’Email ci-dessous.',
    speakUpErrorLabel: 'Échec de transmission — votre signalement n’a PAS été reçu. Réessayez ou appelez le +592 622-1061.',
  },
  pt: {
    branchesTitle: 'Matriz Georgetown e Unidade Amazonia Mall',
    branches: [
      { id: 'hq', name: 'Matriz Mandela Avenue', address: OFFICIAL_CONTACTS.hqAddress, phone: OFFICIAL_CONTACTS.hqPhone, hours: 'Seg – Sex: 08:00 – 16:30' },
      { id: 'mall', name: 'Unidade Amazonia Mall', address: OFFICIAL_CONTACTS.mallAddress, phone: OFFICIAL_CONTACTS.mallPhone, hours: 'Seg – Sáb: 10:00 – 20:00 · Dom: até 20:00' },
    ],
    directLinesLabel: 'Loja, WhatsApp e Linha Internacional',
    storeTextLabel: 'Loja / Texto',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'EUA / Intl',
    hotlineBannerLabel: 'Linha Direta de Ética e Valores',
    sendingLabel: 'Enviando...',
    deliveryErrorLabel: 'Falha ao conectar ao servidor. Sua mensagem ainda não foi enviada — use WhatsApp ou E-mail.',
    emailFallbackCta: 'Enviar por E-mail',
    whatsappFallbackCta: 'Enviar via WhatsApp',
    manualDispatchTitle: 'Pronto para Enviar — Escolha seu Canal Direto',
    manualDispatchBody: 'O envio automático pela web não está ativado neste ambiente. Clique em WhatsApp ou E-mail abaixo para enviar sua solicitação diretamente à equipe de Georgetown.',
    speakUpManualTitle: 'Envio Direto Necessário',
    speakUpManualBody: 'O portal online não está conectado a um servidor; nada foi enviado automaticamente. Ligue para a linha confidencial (+592 622-1061) ou envie por E-mail abaixo.',
    speakUpErrorLabel: 'Falha no envio — seu relato NÃO foi recebido. Tente novamente ou ligue para +592 622-1061.',
  },
  zh: {
    branchesTitle: '乔治敦总部与 Amazonia Mall 门店',
    branches: [
      { id: 'hq', name: 'Mandela 大道公司总部', address: OFFICIAL_CONTACTS.hqAddress, phone: OFFICIAL_CONTACTS.hqPhone, hours: '周一至周五：08:00 – 16:30' },
      { id: 'mall', name: 'Amazonia Mall 门店', address: OFFICIAL_CONTACTS.mallAddress, phone: OFFICIAL_CONTACTS.mallPhone, hours: '周一至周六：10:00 AM – 8:00 PM · 周日营业至 8:00 PM' },
    ],
    directLinesLabel: '商城客服、WhatsApp 与国际直线',
    storeTextLabel: '商城 / 短信',
    whatsappLabel: 'WhatsApp',
    usLineLabel: '美国 / 国际',
    hotlineBannerLabel: '商业道德与价值观直拨热线',
    sendingLabel: '正在提交...',
    deliveryErrorLabel: '无法连接服务器，您的咨询尚未发送 — 请使用下方 WhatsApp 或邮件直接发送。',
    emailFallbackCta: '通过邮件发送',
    whatsappFallbackCta: '通过 WhatsApp 发送',
    manualDispatchTitle: '内容已就绪 — 请选择直连渠道发送',
    manualDispatchBody: '当前环境未启用自动服务器投递，内容尚未自动发出。请点击下方 WhatsApp 或邮件按钮直接发送至乔治敦团队。',
    speakUpManualTitle: '请通过直连渠道提交报告',
    speakUpManualBody: '当前在线通道未连接后台服务器，报告尚未自动上传。为避免遗漏，请直接致电保密热线（+592 622-1061）或点击下方邮件发送。',
    speakUpErrorLabel: '提交失败 — 您的报告未被接收。请重试或直接致电 +592 622-1061。',
  },
};
