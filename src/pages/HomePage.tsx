import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="HE-MO Mobile Car Detailing"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="SAN FRANCISCO & BAY AREA MOBILE DETAILING"
          title="Wow Auto Detailers"
          serifTitle="Showroom Auto Detailing"
          primaryButton={{
            text: "Book Your Detail",
            href: "#contact-form-portrait"
          }}
          secondaryButton={{
            text: "CALL (510) 397-9994",
            href: "tel:+12138541560"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797892896797-1a66tivl.jpg"
          imageAlt="close up of clean car headlight"
          marquee={[
            "We bring showroom shine to your driveway",
            "Mobile paint correction and ceramic shield"
          ]}
          ariaLabel="Hero"
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="Bespoke mobile detailing across Gardena and Los Angeles."
          statementEmphasis={[
            "mobile",
            "detailing"
          ]}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893106977-klzik4jq.jpg",
              imageAlt: "Close up on car care process",
              caption: "2024 · Ceramic shield coating",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893534729-cz5wrnt0.jpg",
              imageAlt: "Close up on car care process",
              caption: "2024 · Paint correction polish",
              orientation: "portrait"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893600829-slvzvcyu.jpg",
              imageAlt: "Young man washing car on carwash station outdoor",
              caption: "2024 · Interior steam extraction",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893483451-7ycsv79j.jpg",
              imageAlt: "Man washing his car in a garage",
              caption: "2024 · Two-bucket foam wash",
              orientation: "portrait"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893278821-jla70h29.jpg",
              imageAlt: "Man washing the car tire",
              caption: "2025 · Deep wheel rim detailing",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893319247-4g87x21v.jpg",
              imageAlt: "Close up on car care process",
              caption: "2025 · Dashboard restoration",
              orientation: "portrait"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893390718-75b9oaaj.jpg",
              imageAlt: "Close up on car care process",
              caption: "2025 · Door jamb detailing",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3LyuwtSdeA1S0DrZNtiJxgh8OVC/uploaded-1797893464944-r6uo8aer.jpg",
              imageAlt: "Close up on car care process",
              caption: "2026 · Mirror finish inspection",
              orientation: "portrait"
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="SIGNATURE"
          serifTitle="PACKAGES"
          items={[
            {
              name: "Super Package",
              price: "From $100",
              period: "mobile service",
              description: "Essential exterior hand wash and interior vacuum.",
              features: [
                "Foam bath & hand wash",
                "Interior wipe-down & vacuum",
                "Window glass cleaning",
                "Tire shine & ceramic spray"
              ],
              cta: {
                text: "Book Package",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Premium Detail",
              price: "From $210",
              period: "mobile service",
              description: "Deep maintenance detailing and leather care.",
              features: [
                "Full hand wash & wheel clean",
                "Door jambs & dashboard detail",
                "Deep cabin vacuuming",
                "Leather conditioning & sealant"
              ],
              cta: {
                text: "Book Package",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Complete Detail",
              price: "From $360",
              period: "mobile service",
              description: "Total interior steam sanitation and paint sealant.",
              features: [
                "Iron decontamination & clay bar",
                "6-month paint sealant protection",
                "Interior steam sanitation",
                "Hot-water seat extraction"
              ],
              featured: true,
              badge: "MOST POPULAR",
              cta: {
                text: "Book Package",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Paint & Ceramic",
              price: "From $550",
              period: "mobile service",
              description: "Machine gloss polish to erase swirls with ceramic shield.",
              features: [
                "Full decontamination & clay bar",
                "Machine gloss polish",
                "6-month ceramic shield",
                "Deep interior refresh"
              ],
              cta: {
                text: "Book Package",
                href: "#contact-form-portrait"
              }
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="HM"
          label="OUR PROMISE"
          text="We deliver flawless showroom finishes right to your driveway every single time."
          serifWords={[
            "showroom",
            "finishes"
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="HE-MO Mobile"
          heavyTitle="TRUSTED BY"
          serifTitle="LA Car Owners"
          items={[
            {
              quote: "Awesome job, took care of all the issues I wanted them to do. Would definitely recommend them, A1 service!",
              name: "Carlos M.",
              role: "Verified Customer, Gardena",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193622.jpg"
            },
            {
              quote: "Definitely recommend! The best part is they come to your house so you don't have to wait somewhere.",
              name: "Brandon R.",
              role: "Verified Customer, South Bay",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193591.jpg"
            },
            {
              quote: "Scheduled an interior detail on a 2013 Silverado, they did a great job, very thorough.",
              name: "Kevin L.",
              role: "Silverado Owner, Gardena",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-car-interior-brown-white-colors_181624-31196.jpg"
            },
            {
              quote: "Awesome job on my Tesla paint correction. Mirror finish right in my driveway without any hassle.",
              name: "Rachel Fletcher",
              role: "Tesla Owner, Palos Verdes",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-chosing-car-car-showroom_1303-29645.jpg"
            },
            {
              quote: "The ceramic shield package is worth every penny. Deep shine and rain slides right off the hood.",
              name: "Imogen Turner",
              role: "Porsche Owner, Torrance",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-woman-sitting-her-car_1303-27449.jpg"
            },
            {
              quote: "Interior steam sanitation eliminated all pet hair and odors completely. Outstanding doorstep service.",
              name: "James Brooks",
              role: "SUV Owner, Manhattan Beach",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-man-car_23-2147986209.jpg"
            },
            {
              quote: "Self-contained rig with spot-free water means flawless results everywhere. Highest quality mobile detail.",
              name: "Connor Foster",
              role: "Customer, Redondo Beach",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-customer-car-dealership-posing_651396-1177.jpg"
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="TRANSFORM"
          serifTitle="YOUR RIDE"
          fields={[
            {
              name: "fullName",
              label: "Full Name",
              type: "text",
              required: true
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              required: true
            },
            {
              name: "vehicleModel",
              label: "Vehicle Model",
              type: "text",
              required: true
            },
            {
              name: "package",
              label: "Package Choice",
              type: "text",
              required: true
            },
            {
              name: "preferredDay",
              label: "Preferred Day",
              type: "text",
              required: false
            }
          ]}
          submitText="Book Your Detail"
          successText="Thank you! We will confirm your reservation shortly."
          sendingText="Sending request..."
          errorText="Failed to send. Call +1 (213) 854-1560."
        />
      </div>
    </>
  );
}
