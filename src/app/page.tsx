"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import SplitAboutMetric from '@/components/sections/about/SplitAboutMetric';
import FeatureCardFour from '@/components/sections/feature/FeatureCardFour';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Bell, Briefcase, Calendar, Dumbbell, Gift, Heart, Home, Sparkles, Star, UtensilsCrossed, Waves } from "lucide-react";

export default function LuxeHotelPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="large"
      sizing="small"
      background="plain"
      cardStyle="solid-bordered"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Luxe Hotel"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985469363-9jkhttg2.jpg"
          logoAlt="Luxe Hotel Logo"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Rooms", id: "product" },
            { name: "Amenities", id: "feature" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Experience Luxury Hospitality"
          description="Discover our world-class amenities, impeccable service, and timeless elegance designed for your perfect stay"
          tag="Premium Resort"
          tagIcon={Sparkles}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985470179-70byj59o.jpg",
              imageAlt: "Luxury hotel lobby with chandelier and marble floors"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985470914-9i36301a.jpg",
              imageAlt: "Elegant hotel bedroom suite with king bed"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985471414-bad86v2f.jpg",
              imageAlt: "Resort swimming pool with sun loungers"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985472123-jcogsw83.jpg",
              imageAlt: "Hotel exterior building architecture at sunset"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985472826-667kpakg.jpg",
              imageAlt: "Fine dining restaurant with elegant table settings"
            }
          ]}
          buttons={[
            { text: "Book Your Stay", href: "contact" },
            { text: "View Rooms", href: "product" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAboutMetric
          title="A Legacy of Timeless Elegance"
          description={[
            "For over 50 years, Luxe Hotel has been synonymous with sophisticated hospitality and exceptional service. Nestled in the heart of the city, our property combines classical architecture with modern luxury, offering guests an unforgettable escape from the everyday. Our commitment to excellence is reflected in every detail, from our meticulously curated rooms to our award-winning dining experiences."
          ]}
          metrics={[
            { label: "Years of Excellence", value: "50+" },
            { label: "Guest Satisfaction Rate", value: "98%" }
          ]}
          showBorder={false}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardFour
          title="Our Premium Amenities"
          description="Discover world-class facilities designed for your comfort and relaxation"
          tag="Facilities"
          tagIcon={Award}
          textboxLayout="default"
          animationType="slide-up"
          features={[
            {
              title: "Luxury Spa",
              description: "Rejuvenate with our signature treatments and wellness programs",
              icon: Sparkles
            },
            {
              title: "Fine Dining",
              description: "Savor exquisite cuisine prepared by our award-winning chefs",
              icon: UtensilsCrossed
            },
            {
              title: "Olympic Pool",
              description: "Swim and relax in our state-of-the-art aquatic facilities",
              icon: Waves
            },
            {
              title: "24/7 Concierge",
              description: "Dedicated service team available round the clock for your needs",
              icon: Bell
            },
            {
              title: "Business Center",
              description: "Fully equipped conference rooms and high-speed internet",
              icon: Briefcase
            },
            {
              title: "Fitness Studio",
              description: "State-of-the-art gym with personal training services",
              icon: Dumbbell
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardOne
          title="Choose Your Room"
          description="Select from our carefully curated collection of luxurious accommodations"
          tag="Room Types"
          tagIcon={Home}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "1",
              name: "Standard Room",
              price: "$199/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985473416-gdd8lp25.jpg",
              imageAlt: "Standard room with comfortable bed and city view"
            },
            {
              id: "2",
              name: "Deluxe Suite",
              price: "$349/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985474025-fxzf8tyc.jpg",
              imageAlt: "Deluxe suite with king bed and sitting area"
            },
            {
              id: "3",
              name: "Presidential Suite",
              price: "$699/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985474552-xgiiarfn.jpg",
              imageAlt: "Presidential suite with luxury furnishings and amenities"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Room Rate Plans"
          description="Flexible pricing options for your convenience"
          tag="Special Offers"
          tagIcon={Gift}
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {
              id: "1",
              price: "$199",
              name: "Standard Room",
              buttons: [
                { text: "Book Now", href: "contact" },
                { text: "Learn More", href: "#" }
              ],
              features: [
                "1 King or 2 Twin beds",
                "Premium bedding and pillows",
                "Work desk and ergonomic chair",
                "Smart TV and streaming services",
                "Complimentary WiFi",
                "Daily housekeeping"
              ]
            },
            {
              id: "2",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$349",
              name: "Deluxe Suite",
              buttons: [
                { text: "Book Now", href: "contact" },
                { text: "Learn More", href: "#" }
              ],
              features: [
                "Separate living area",
                "King bedroom suite",
                "Marble bathroom with jacuzzi",
                "Premium minibar",
                "Priority dining reservations",
                "Complimentary spa credit"
              ]
            },
            {
              id: "3",
              price: "$699",
              name: "Presidential Suite",
              buttons: [
                { text: "Book Now", href: "contact" },
                { text: "Concierge", href: "contact" }
              ],
              features: [
                "3 rooms with panoramic views",
                "Private elevator access",
                "Personal concierge service",
                "Gourmet minibar",
                "Exclusive spa access",
                "Private dining service"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardThree
          title="Guest Reviews"
          description="See what our valued guests have to say about their experience"
          tag="Testimonials"
          tagIcon={Heart}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              handle: "@sarahjohnson",
              testimonial: "Absolutely stunning property! The service was impeccable and the attention to detail was remarkable. I felt truly pampered during my stay. Highly recommend for anyone seeking luxury hospitality.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985476874-i3i5e67k.jpg",
              imageAlt: "Sarah Johnson profile"
            },
            {
              id: "2",
              name: "Michael Chen",
              handle: "@michaelchen_travel",
              testimonial: "Best hotel experience of my life. The spa was heavenly, the restaurant food was exquisite, and the room views were breathtaking. Cannot wait to return!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985477464-lz38mbaf.jpg",
              imageAlt: "Michael Chen profile"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              handle: "@emilyeats",
              testimonial: "The fine dining restaurant alone is worth the stay. Every course was a masterpiece. Staff went above and beyond to make our anniversary celebration special.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985478181-qp7vxtsg.jpg",
              imageAlt: "Emily Rodriguez profile"
            },
            {
              id: "4",
              name: "David Kim",
              handle: "@davidkimtravel",
              testimonial: "Perfect for business travelers. The business center was fully equipped, WiFi was lightning fast, and the concierge helped me with everything. Professional and welcoming.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985478957-28fd7wpe.jpg",
              imageAlt: "David Kim profile"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Reservations"
          title="Ready to Experience Luxury?"
          description="Book your stay today and discover why Luxe Hotel is the preferred choice for discerning travelers. Our team is ready to ensure your perfect getaway."
          tagIcon={Calendar}
          inputPlaceholder="Enter your email address"
          buttonText="Check Availability"
          termsText="We respect your privacy. Your booking inquiry will be handled securely and promptly by our reservations team."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763985469363-9jkhttg2.jpg"
          logoText="Luxe Hotel"
          logoWidth={140}
          logoHeight={40}
          copyrightText="© 2025 Luxe Hotel. All rights reserved."
          columns={[
            {
              title: "Rooms",
              items: [
                { label: "Standard Room", href: "product" },
                { label: "Deluxe Suite", href: "product" },
                { label: "Presidential Suite", href: "product" }
              ]
            },
            {
              title: "Hotel",
              items: [
                { label: "About Us", href: "about" },
                { label: "Amenities", href: "feature" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Information",
              items: [
                { label: "Booking Policy", href: "#" },
                { label: "Cancellation", href: "#" },
                { label: "FAQs", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}