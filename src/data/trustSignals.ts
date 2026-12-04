/**
 * One wording for every page. LINE and the inquiry form accept messages
 * anytime; the phone is answered only during these hours.
 * `summary` is built from the two halves so the hero and the footer cannot drift.
 */
const lineForm = 'LINE・フォームは24時間受付';
const phoneHours = 'お電話は9:00〜19:00';
const phoneNote = '土日祝も対応、不定休';

export const RECEPTION = {
  lineForm,
  phoneHours,
  phoneNote,
  summary: `${lineForm}／${phoneHours}`,
  summaryWithNote: `${lineForm}／${phoneHours}（${phoneNote}）`,
} as const;

/** Shared trust / Information Gain signals for AIO + CVR */
export const TRUST = {
  brand: '車の出張パーツ取付 特急便',
  years: '施工歴3年以上',
  annualJobs: '年間300台以上',
  specialist: '専門員が直接訪問',
  doorPrice: '28,000円〜',
  tireHousePrice: '39,000円〜',
  roofPrice: '55,000円〜',
  phone: '070-8428-0866',
  lineUrl: 'https://lin.ee/g4NPYZ3',
  areas:
    '大阪府・兵庫県・京都府・滋賀県・奈良県・和歌山県・三重県・愛知県',
  hours: RECEPTION.summaryWithNote,
} as const;

export const ORGANIZATION_ID = 'https://abura.site/#organization';

/**
 * Share image used by og:image, twitter:image, and LocalBusiness JSON-LD.
 * File is a URL-safe copy of `public/images/deadning image0.jpg`
 * (the source filename contains a space and is a poor share URL).
 */
export const SHARE_IMAGE_URL = 'https://abura.site/images/og-image.jpg';

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: TRUST.brand,
    url: 'https://abura.site/deadning/',
    telephone: TRUST.phone,
    description: `${TRUST.years}・${TRUST.annualJobs}の専門員がご自宅駐車場へ直接訪問する出張デッドニング専門サービス。立会不要。気になる方は作業を横で見ることもできます。材料・機器の持ち込み同時取付、損害保険加入済。`,
    areaServed: [
      ...TRUST.areas.split('・').map((name) => ({
        '@type': 'State',
        name,
      })),
      {
        '@type': 'AdministrativeArea',
        name: '沖縄本島',
        containedInPlace: { '@type': 'State', name: '沖縄県' },
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: TRUST.phone,
      contactType: 'customer service',
      availableLanguage: 'Japanese',
      areaServed: 'JP',
    },
  };
}
