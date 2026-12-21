import { IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';
import { useAnalytics } from '@/components/Analytics/useAnalytics';
import { LAUNCH_FEE } from './EmergingManagers';
import s from './EmergingManagers.module.css';

/** Slim strip promoting the launch offer; links to /emerging-managers. */
export function LaunchBanner() {
  const { trackEvent } = useAnalytics();

  return (
    <div className={s.banner}>
      <span className={s.bannerText}>
        <strong>Launch your first fund or SPV in Singapore in 3 weeks.</strong> Formation, a licensed host manager, KYC and an LP portal, set up by our team. {LAUNCH_FEE.rate} of your raise, nothing upfront.
      </span>
      <Link
        href="/emerging-managers"
        className={s.bannerLink}
        onClick={() =>
          trackEvent({
            action: 'launch_free_banner_click',
            category: 'launch_free',
            label: 'launch_offer',
          })
        }
      >
        See the offer <IconArrowRight size={15} />
      </Link>
    </div>
  );
}
