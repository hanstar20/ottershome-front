import { footerExternalLinks, footerQuickLinks, primaryNavigationItems } from '@/data/site/navigation';
import type { PopupNotice, SiteSettings } from '@/types/cms';

import type { FooterInfoItem, SiteLayoutViewModel } from '../types';

interface MapLayoutDataInput {
  readonly siteSettings: SiteSettings | null;
  readonly popupNotice: PopupNotice | null;
}

function buildFooterInfoItems(siteSettings: SiteSettings | null): readonly FooterInfoItem[] {
  return [
    {
      label: '주소',
      value: siteSettings?.address ?? '주소 업데이트 예정',
    },
    {
      label: '연락처',
      value: siteSettings?.phone ?? '연락처 업데이트 예정',
    },
    {
      label: '운영시간',
      value:
        siteSettings?.businessHoursWeekday && siteSettings.businessHoursWeekend
          ? `평일 ${siteSettings.businessHoursWeekday} / 주말 ${siteSettings.businessHoursWeekend}`
          : '운영시간 업데이트 예정',
    },
  ] as const;
}

function buildReservationAction(siteSettings: SiteSettings | null) {
  if (siteSettings?.reservationUrl) {
    return {
      label: '예약하기',
      href: siteSettings.reservationUrl,
      external: true,
    } as const;
  }

  return {
    label: '예약하기',
    href: '/programs',
  } as const;
}

export function mapLayoutData({ siteSettings, popupNotice }: MapLayoutDataInput): SiteLayoutViewModel {
  const reservationAction = buildReservationAction(siteSettings);

  return {
    noticeBar: null,
    popupNotice:
      popupNotice?.enabled && (popupNotice.title || popupNotice.message)
        ? {
            enabled: true,
            title: popupNotice.title ?? undefined,
            message: popupNotice.message ?? undefined,
            action:
              popupNotice.linkUrl && popupNotice.linkLabel
                ? {
                    label: popupNotice.linkLabel,
                    href: popupNotice.linkUrl,
                    external: popupNotice.linkUrl.startsWith('http'),
                  }
                : undefined,
          }
        : null,
    header: {
      brandName: '이웃집수달',
      brandTagline: '세상에서 가장 가까운 수달 친구',
      homeHref: '/',
      navItems: primaryNavigationItems,
      primaryCta: reservationAction,
    },
    footer: {
      brandLabel: '이웃집수달',
      summary: '브랜드 경험과 방문 정보를 한 번에 정리하는 수달 체험 공간 홈페이지',
      infoItems: buildFooterInfoItems(siteSettings),
      quickLinks: footerQuickLinks,
      externalLinks: footerExternalLinks.map((item) =>
        item.label === '네이버 예약'
          ? {
              label: item.label,
              href: reservationAction.href,
              external: reservationAction.external,
            }
          : item
      ),
    },
  };
}
