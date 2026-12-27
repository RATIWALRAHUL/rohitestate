import Link from "next/link";
import { Pill } from "@/components/ui/Pill";
import { PhoneIcon, ChatIcon, PinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT } from "@/lib/seo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <Reveal className={styles.brand}>
            <Link href="/" aria-label="PlotInNaviMumbai Home" className={styles.logoLink}>
              {/* eslint-disable-next-line @next/next/no-img-element -- transparent white brand logo */}
              <img
                src="/images/logo-light.png"
                alt="PlotInNaviMumbai — Trust, Transparency, Growth"
                className={styles.logoImg}
              />
            </Link>
            <p className={styles.tagline}>
              Independent, documentation-first land advisory across Ulwe, Kharghar, Panvel,
              Taloja and Dronagiri.
            </p>
            <div className={styles.btnWrap}>
              <Pill href="/contact">Book Site Visit</Pill>
            </div>
          </Reveal>

          <Reveal delay={0.08} className={styles.col}>
            <p className={styles.colTitle}>Quick Links</p>
            <Link href="/why-navi-mumbai">Why Navi Mumbai</Link>
            <Link href="/#projects">Our Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </Reveal>

          <Reveal delay={0.16} className={styles.col}>
            <p className={styles.colTitle}>Contact Information</p>
            <a href={CONTACT.tel} className={styles.contactRow}>
              <PhoneIcon className={styles.contactIcon} />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactRow}
            >
              <ChatIcon className={styles.contactIcon} />
              <span>WhatsApp Advisory</span>
            </a>
            <p className={styles.contactRow}>
              <PinIcon className={styles.contactIcon} />
              <span>{CONTACT.addressShort}</span>
            </p>
          </Reveal>

          <Reveal delay={0.24} className={styles.col}>
            <p className={styles.colTitle}>Key Nodes &amp; Legal</p>
            <div className={styles.nodes}>
              <span>Ulwe</span>
              <span>Kharghar</span>
              <span>Panvel</span>
              <span>Taloja</span>
              <span>Dronagiri</span>
            </div>
            <Link href="/contact">Privacy Policy</Link>
            <Link href="/contact">Terms of Service</Link>
            <p className={styles.disclaimer}>
              Prices, availability and approvals are subject to change. Informational
              guidance only.
            </p>
          </Reveal>
        </div>

        <div className={styles.bottom}>
          <p>PLOTINNAVIMUMBAI.COM</p>
          <p>© 2026 Riyasat Infra &amp; Advisory. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
