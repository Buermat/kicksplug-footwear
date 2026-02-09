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

export const LatestProductsSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#1f2524] py-28 px-[91px]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-24">
          <div className="flex justify-between gap-[219px]">
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#ffffffd9] text-5xl tracking-[0] leading-[68px] max-w-[495px]">
              Stay Updated, Stay Connected
            </h2>

            <div className="flex flex-col gap-[27px] max-w-[541px]">
              <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#ffffffd9] text-2xl tracking-[0] leading-[normal]">
                Get Our News and Update
              </h3>

              <div className="flex gap-4">
                <Input
                  type="email"
                  placeholder="Enter your Email"
                  className="h-14 w-[354px] bg-[#ffffff1a] rounded-[100px] border-2 border-[#ffffff0d] pl-6 [font-family:'Poppins',Helvetica] font-medium text-[#ffffffd9] text-base placeholder:text-[#ffffffd9]"
                />

                <Button className="h-14 w-[167px] bg-[#f36202] hover:bg-[#f36202]/90 rounded-[100px] [font-family:'Poppins',Helvetica] font-semibold text-white text-base">
                  Subscribe
                </Button>
              </div>

              <p className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffff8c] text-base tracking-[0] leading-[normal]">
                By Subscribing you agree to our{" "}
                <span className="underline">Privacy Policy</span>
              </p>
            </div>
          </div>

          <Separator className="bg-[#ffffff1a] h-0.5" />

          <div className="flex justify-between gap-[142px]">
            <div className="flex flex-col gap-[73px] max-w-[414px]">
              <img
                className="w-[171px] h-[43.6px]"
                alt="KicksPlug Logo"
                src="/figmaAssets/group-1.png"
              />

              <p className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffffbf] text-base tracking-[0] leading-[normal]">
                Design footwear that blends innovation, comfort, and timeless
                style, made for people who move with purpose
              </p>
            </div>

            <div className="flex gap-[60px]">
              <nav className="flex flex-col gap-5">
                <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#ffffffb5] text-2xl tracking-[0] leading-[normal]">
                  {footerLinks.about.title}
                </h4>
                {footerLinks.about.links.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffffb5] text-base tracking-[0] leading-[normal] hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </nav>

              <nav className="flex flex-col gap-5">
                <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#ffffffb5] text-2xl tracking-[0] leading-[normal]">
                  {footerLinks.help.title}
                </h4>
                {footerLinks.help.links.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffffb5] text-base tracking-[0] leading-[normal] hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </nav>

              <nav className="flex flex-col gap-5">
                <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#ffffffb5] text-2xl tracking-[0] leading-[normal]">
                  {footerLinks.product.title}
                </h4>
                {footerLinks.product.links.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffffb5] text-base tracking-[0] leading-[normal] hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </nav>

              <nav className="flex flex-col gap-5">
                <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#ffffffb5] text-2xl tracking-[0] leading-[normal]">
                  {footerLinks.company.title}
                </h4>
                {footerLinks.company.links.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffffb5] text-base tracking-[0] leading-[normal] hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <Separator className="bg-[#ffffff1a] h-0.5" />

          <div className="flex justify-between items-center">
            <p className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffffb2] text-xl tracking-[0] leading-[normal]">
              KicksPlug Copyright 2026. All Rights Reserved
            </p>

            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#ffffffb2] text-xl tracking-[0] leading-[normal]">
              Powered by Buernix Tech
            </p>
          </div>
        </div>

        <div className="absolute bottom-[156px] left-[107px] flex gap-[7px]">
          {socialIcons.map((icon, index) => (
            <a
              key={index}
              href="#"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                className="w-[78px] h-[156px]"
                alt={icon.alt}
                src={icon.src}
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
