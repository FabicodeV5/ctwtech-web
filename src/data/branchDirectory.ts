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
}

export const BRANCH_DIRECTORY: Record<Locale, BranchDirectoryLocale> = {
  en: {
    branchesTitle: 'Georgetown Headquarters & Mall Branch',
    branches: [
      {
        id: 'hq',
        name: 'Mandela Avenue Headquarters',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        hours: 'Mon – Fri: 08:00 – 16:30',
      },
      {
        id: 'mall',
        name: 'Amazonia Mall Location',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        hours: 'Mon – Sat: 10:00 AM – 8:00 PM · Sun: until 8:00 PM',
      },
    ],
    directLinesLabel: 'Store, WhatsApp & International Lines',
    storeTextLabel: 'Store / Text',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'US / Intl',
    hotlineBannerLabel: 'Direct Ethics & Values Hotline',
    sendingLabel: 'Sending...',
    deliveryErrorLabel: 'Could not reach the server. Use Email or WhatsApp below to send immediately.',
    emailFallbackCta: 'Open in Email',
    whatsappFallbackCta: 'Send via WhatsApp',
  },
  es: {
    branchesTitle: 'Sede Central Georgetown y Sucursal en Mall',
    branches: [
      {
        id: 'hq',
        name: 'Sede Central Mandela Avenue',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        hours: 'Lun – Vie: 08:00 – 16:30',
      },
      {
        id: 'mall',
        name: 'Sucursal Amazonia Mall',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        hours: 'Lun – Sáb: 10:00 AM – 8:00 PM · Dom: hasta 8:00 PM',
      },
    ],
    directLinesLabel: 'Tienda, WhatsApp y Línea Internacional',
    storeTextLabel: 'Tienda / SMS',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'EE. UU. / Intl',
    hotlineBannerLabel: 'Línea Directa de Ética y Valores',
    sendingLabel: 'Enviando...',
    deliveryErrorLabel: 'No se pudo conectar al servidor. Envíe de inmediato por Correo o WhatsApp.',
    emailFallbackCta: 'Enviar por Correo',
    whatsappFallbackCta: 'Enviar por WhatsApp',
  },
  fr: {
    branchesTitle: 'Siège de Georgetown & Boutique Amazonia Mall',
    branches: [
      {
        id: 'hq',
        name: 'Siège Mandela Avenue',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        hours: 'Lun – Ven : 08h00 – 16h30',
      },
      {
        id: 'mall',
        name: 'Boutique Amazonia Mall',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        hours: 'Lun – Sam : 10h00 – 20h00 · Dim : jusqu’à 20h00',
      },
    ],
    directLinesLabel: 'Boutique, WhatsApp & Ligne Internationale',
    storeTextLabel: 'Boutique / SMS',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'US / Intl',
    hotlineBannerLabel: 'Ligne Directe Éthique & Valeurs',
    sendingLabel: 'Envoi en cours...',
    deliveryErrorLabel: 'Serveur indisponible. Envoyez directement par Email ou WhatsApp.',
    emailFallbackCta: 'Envoyer par Email',
    whatsappFallbackCta: 'Envoyer sur WhatsApp',
  },
  pt: {
    branchesTitle: 'Matriz Georgetown e Unidade Amazonia Mall',
    branches: [
      {
        id: 'hq',
        name: 'Matriz Mandela Avenue',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        hours: 'Seg – Sex: 08:00 – 16:30',
      },
      {
        id: 'mall',
        name: 'Unidade Amazonia Mall',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        hours: 'Seg – Sáb: 10:00 – 20:00 · Dom: até 20:00',
      },
    ],
    directLinesLabel: 'Loja, WhatsApp e Linha Internacional',
    storeTextLabel: 'Loja / Texto',
    whatsappLabel: 'WhatsApp',
    usLineLabel: 'EUA / Intl',
    hotlineBannerLabel: 'Linha Direta de Ética e Valores',
    sendingLabel: 'Enviando...',
    deliveryErrorLabel: 'Não foi possível conectar ao servidor. Envie agora por E-mail ou WhatsApp.',
    emailFallbackCta: 'Enviar por E-mail',
    whatsappFallbackCta: 'Enviar via WhatsApp',
  },
  zh: {
    branchesTitle: '乔治敦总部与 Amazonia Mall 门店',
    branches: [
      {
        id: 'hq',
        name: 'Mandela 大道公司总部',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        hours: '周一至周五：08:00 – 16:30',
      },
      {
        id: 'mall',
        name: 'Amazonia Mall 门店',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        hours: '周一至周六：10:00 AM – 8:00 PM · 周日营业至 8:00 PM',
      },
    ],
    directLinesLabel: '商城客服、WhatsApp 与国际直线',
    storeTextLabel: '商城 / 短信',
    whatsappLabel: 'WhatsApp',
    usLineLabel: '美国 / 国际',
    hotlineBannerLabel: '商业道德与价值观直拨热线',
    sendingLabel: '正在提交...',
    deliveryErrorLabel: '无法连接服务器，请点击下方按钮通过邮件或 WhatsApp 立即发送。',
    emailFallbackCta: '通过邮件发送',
    whatsappFallbackCta: '通过 WhatsApp 发送',
  },
};
