import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  about: {
    title: "About",
    links: ["Company", "Press", "Careers", "Leadership"],
  },
  help: {
    title: "Help",
    links: ["Help Center", "Support Team", "Community", "FAQs"],
  },
  product: {
    title: "Product",
    links: ["Overview", "Credit Card", "Finance Modeling", "Business Account"],
  },
  company: {
    title: "Company",
    links: ["About", "News & Blog", "Contact"],
  },
};

const socialIcons = [
  { src: "/figmaAssets/frame-21.svg", alt: "Social Icon 1" },
  { src: "/figmaAssets/frame-22.svg", alt: "Social Icon 2" },
  { src: "/figmaAssets/frame-23.svg", alt: "Social Icon 3" },
];

export const Footer = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#1f2524] py-12 sm:py-16 lg:py-28 px-4 sm:px-8 lg:px-[91px]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-12 sm:gap-16 lg:gap-24">
          <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-16">
            <h2 className="font-semibold text-white/85 text-3xl sm:text-4xl lg:text-5xl leading-tight lg:leading-[68px] max-w-[495px]">
              Stay Updated, Stay Connected
            </h2>

            <div className="flex flex-col gap-5 sm:gap-[27px] max-w-[541px]">
              <h3 className="font-semibold text-white/85 text-xl sm:text-2xl">
                Get Our News and Update
              </h3>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Input
                  type="email"
                  placeholder="Enter your Email"
                  className="h-14 w-full sm:flex-1 bg-white/10 rounded-[100px] border-2 border-white/5 pl-6 font-medium text-white/85 text-base placeholder:text-white/85"
                  data-testid="input-newsletter-email"
                />

                <Button
                  className="h-14 w-full sm:w-[167px] bg-[#f36202] hover:bg-[#f36202]/90 rounded-[100px] font-semibold text-white text-base"
                  data-testid="button-subscribe"
                >
                  Subscribe
                </Button>
              </div>

              <p className="font-medium text-white/55 text-sm sm:text-base">
                By Subscribing you agree to our{" "}
                <span className="underline cursor-pointer hover:text-white/70 transition-colors">Privacy Policy</span>
              </p>
            </div>
          </div>

          <Separator className="bg-white/10 h-0.5" />

          <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16">
            <div className="flex flex-col gap-6 sm:gap-10 max-w-[414px]">
              <img
                className="w-[140px] sm:w-[171px] h-auto"
                alt="KicksPlug Logo"
                src="/figmaAssets/group-1.png"
                data-testid="img-footer-logo"
              />

              <p className="font-medium text-white/75 text-sm sm:text-base">
                Design footwear that blends innovation, comfort, and timeless
                style, made for people who move with purpose
              </p>

              <div className="flex gap-3">
                {socialIcons.map((icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="hover:opacity-80 transition-opacity"
                    data-testid={`link-social-${index}`}
                  >
                    <img
                      className="w-12 h-12 sm:w-14 sm:h-14"
                      alt={icon.alt}
                      src={icon.src}
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 lg:gap-[60px]">
              {Object.values(footerLinks).map((section) => (
                <nav key={section.title} className="flex flex-col gap-4 sm:gap-5">
                  <h4 className="font-semibold text-white/70 text-lg sm:text-2xl">
                    {section.title}
                  </h4>
                  {section.links.map((link, index) => (
                    <a
                      key={index}
                      href="#"
                      className="font-medium text-white/70 text-sm sm:text-base hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          </div>

          <Separator className="bg-white/10 h-0.5" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-medium text-white/70 text-sm sm:text-base lg:text-xl text-center sm:text-left">
              KicksPlug Copyright 2026. All Rights Reserved
            </p>

            <p className="font-semibold text-white/70 text-sm sm:text-base lg:text-xl">
              Powered by Buernix Tech
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
