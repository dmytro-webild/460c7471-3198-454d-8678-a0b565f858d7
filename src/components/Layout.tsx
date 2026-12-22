import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="flat" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="JT MOBILE AUTO DETAILING"
          navItems={[
            {
              name: "Overview",
              href: "#hero"
            },
            {
              name: "Features",
              href: "#gallery"
            },
            {
              name: "Packages",
              href: "#pricing-silver-tiers"
            },
            {
              name: "Results",
              href: "#about"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            }
          ]}
          primaryButton={{
            text: "Book Your Detail",
            href: "#contact-form-portrait"
          }}
          contact={[
            {
              label: "info@jtmobileautodetailing.com",
              href: "mailto:info@hemomobile.com"
            },
            {
              label: "+1 (415) 510-9513",
              href: "tel:+12138541560"
            },
            {
              label: "475 Moscow St, San Francisco, CA 94112",
              href: "#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="flat" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="SHOWROOM FINISH"
          titleSerif="IN SAN FRANCISCO."
          imageSrc="https://img.b2bpic.net/free-photo/beautiful-car-polishing-service_23-2149212247.jpg"
          imageAlt="Professional car detailing specialist polishing luxury black car paint"
          pagesTitle="Services & Info"
          pages={[
            {
              label: "Signature Packages",
              href: "#pricing-silver-tiers"
            },
            {
              label: "THE JT DIFFERENCE",
              href: "#gallery"
            },
            {
              label: "Real Finishes",
              href: "#about"
            },
            {
              label: "Customer Reviews",
              href: "#testimonial"
            }
          ]}
          socialsTitle="Follow & Review"
          socials={[
            {
              label: "Instagram",
              href: "#"
            },
            {
              label: "Facebook",
              href: "#"
            },
            {
              label: "Google Business",
              href: "#testimonial"
            },
            {
              label: "Yelp",
              href: "#"
            }
          ]}
          buttonText="Book Your Detail"
          buttonHref="#contact-form-portrait"
          legal={[
            {
              label: "JT MOBILE AUTO DETAILING",
              href: "#"
            },
            {
              label: "475 Moscow St, San Francisco, CA 94112",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
