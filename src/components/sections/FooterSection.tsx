import { ArrowRight, ArrowUp } from 'lucide-react'
import { Container, PageGrid } from '../layout/PageGrid'
import { LinkButton } from '../ui/LinkButton'
import { footer } from '../../data/footer'
import { sectionIds, site } from '../../data/site'

export function FooterSection() {
  return (
    <footer
      id={sectionIds.footer}
      data-section
      className="bg-brand-green pb-6 pt-12 font-display text-brand-white lg:pb-8 lg:pt-16"
    >
      <Container>
        <PageGrid data-reveal className="items-start">
          {/* Column 1: about the author */}
          <div className="flex flex-col gap-4 md:col-span-4 lg:pr-8">
            <h2 className="font-display text-[16px] font-bold leading-[1.65] text-brand-white">
              {footer.aboutTitle}
            </h2>
            <div className="flex items-start gap-4">
              <div
                role="img"
                aria-label={footer.avatarAriaLabel}
                className="flex h-20 w-20 shrink-0 flex-col items-center justify-center border border-dashed border-brand-white/45 bg-brand-dark/[0.22] p-1 text-center font-display text-[10px] leading-[1.25] text-brand-white/80"
              >
                <span>Avatar</span>
                <span>1:1</span>
              </div>
              <p className="max-w-[340px] font-display text-[13px] leading-[1.65] text-brand-white/90">
                {footer.bio}
              </p>
            </div>
          </div>

          {/* Column 2: jump-to-section links */}
          <nav
            aria-label={footer.navAriaLabel}
            className="flex flex-col gap-3 md:col-span-2 lg:col-span-2 lg:col-start-6"
          >
            <h2 className="font-display text-[16px] font-bold leading-[1.65] text-brand-white">
              {footer.navTitle}
            </h2>
            <ul className="flex list-none flex-col gap-2 p-0">
              {footer.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-display text-[13px] text-brand-white/[0.88] no-underline transition-colors duration-200 hover:text-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: social media placeholders */}
          <div className="flex flex-col gap-3 md:col-span-2 lg:col-span-1 lg:col-start-8">
            <h2 className="font-display text-[16px] font-bold leading-[1.65] text-brand-white">
              {footer.socialTitle}
            </h2>
            <ul className="flex list-none flex-col gap-2 p-0">
              {footer.socialItems.map((item) => (
                <li key={item.label}>
                  <LinkButton
                    href={item.href}
                    title={item.title}
                    icon={ArrowRight}
                    variant="inline"
                  >
                    {item.label}
                  </LinkButton>
                </li>
              ))}
            </ul>
          </div>
        </PageGrid>

        {/* Copyright & scroll-to-top bar */}
        <div
          data-reveal
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-brand-white/[0.16] pt-6 font-display text-[13px] text-brand-white/[0.88]"
        >
          <span>{site.copyright}</span>
          <LinkButton
            href={footer.scrollTop.href}
            icon={ArrowUp}
            iconPosition="start"
            variant="scrollTop"
          >
            {footer.scrollTop.label}
          </LinkButton>
        </div>

        {/* Full-width display wordmark */}
        <div
          data-reveal
          aria-hidden="true"
          className="mt-4 select-none whitespace-nowrap text-center font-display text-[clamp(38px,10.6vw,162px)] font-bold leading-none tracking-[-0.02em] text-brand-white"
        >
          {site.wordmark}
        </div>
      </Container>
    </footer>
  )
}
