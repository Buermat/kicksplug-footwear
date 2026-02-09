import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChevronDown } from "lucide-react";

const faqCategories = [
  {
    category: "Orders & Shipping",
    faqs: [
      {
        question: "How long does shipping take?",
        answer: "Standard shipping typically takes 5-7 business days. Express shipping is available for 2-3 business day delivery. International orders may take 10-14 business days depending on your location.",
      },
      {
        question: "Can I track my order?",
        answer: "Yes, once your order is shipped, you'll receive a tracking number via email. You can use this to track your package in real-time through our shipping partner's website.",
      },
      {
        question: "Do you offer free shipping?",
        answer: "We offer free standard shipping on all orders over \u20B5200. For orders below this amount, a flat shipping fee of \u20B525 applies.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    faqs: [
      {
        question: "What is your return policy?",
        answer: "We accept returns within 30 days of purchase. Items must be unworn, in their original packaging, and with all tags attached. Once we receive your return, we'll process your refund within 5-7 business days.",
      },
      {
        question: "How do I exchange a product?",
        answer: "To exchange a product, please contact our support team with your order number and the desired size or style. We'll provide you with a prepaid return label and ship out your new pair as soon as we receive the original.",
      },
      {
        question: "Can I return sale items?",
        answer: "Sale items can be returned for store credit only. They are not eligible for a full refund. The same 30-day return window applies.",
      },
    ],
  },
  {
    category: "Product Information",
    faqs: [
      {
        question: "How do I find the right size?",
        answer: "We provide a detailed size guide on each product page. We recommend measuring your foot length and comparing it with our size chart. If you're between sizes, we suggest sizing up for a more comfortable fit.",
      },
      {
        question: "Are your shoes true to size?",
        answer: "Most of our shoes run true to size. However, some styles may run slightly narrow or wide. Check the product description for specific fit notes, and don't hesitate to reach out to our support team for personalized advice.",
      },
      {
        question: "What materials do you use?",
        answer: "We use premium materials including genuine leather, high-quality synthetic fabrics, recycled materials, and cushioned insoles. Each product page lists the specific materials used for that shoe.",
      },
    ],
  },
  {
    category: "Payment & Security",
    faqs: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), mobile money, bank transfers, and cash on delivery in select areas. All transactions are secured with SSL encryption.",
      },
      {
        question: "Is my payment information secure?",
        answer: "Absolutely. We use industry-standard SSL encryption to protect your personal and payment information. We never store your full credit card details on our servers.",
      },
    ],
  },
];

export const FAQs = (): JSX.Element => {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white w-full overflow-x-hidden">
      <div className="relative bg-[#1d4840]">
        <img
          className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
          alt="Background pattern"
          src="/figmaAssets/grid-and-lines.png"
        />
        <Navbar />
        <div className="relative z-10 mx-auto max-w-[1298px] px-4 sm:px-6 lg:px-4 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-24">
          <div className="text-center max-w-[700px] mx-auto">
            <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6" data-testid="text-faqs-title">
              Frequently Asked Questions
            </h1>
            <p className="font-medium text-white/80 text-sm sm:text-base lg:text-lg leading-7">
              Got questions? We've got answers. Find everything you need to know about our products, shipping, and more.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[800px] mx-auto">
          {faqCategories.map((category, catIndex) => (
            <div key={category.category} className={catIndex > 0 ? "mt-10 sm:mt-14" : ""}>
              <h2 className="font-semibold text-[#1f2524] text-xl sm:text-2xl lg:text-3xl mb-6" data-testid={`text-faq-category-${catIndex}`}>
                {category.category}
              </h2>
              <div className="flex flex-col gap-3">
                {category.faqs.map((faq, faqIndex) => {
                  const key = `${catIndex}-${faqIndex}`;
                  const isOpen = openItems[key];
                  return (
                    <div
                      key={key}
                      className="bg-[#f7f7f7] rounded-2xl overflow-hidden"
                      data-testid={`faq-item-${catIndex}-${faqIndex}`}
                    >
                      <button
                        className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                        onClick={() => toggleItem(key)}
                        data-testid={`button-faq-${catIndex}-${faqIndex}`}
                      >
                        <span className="font-semibold text-[#1f2524] text-base sm:text-lg">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#1f2524]/60 flex-shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                          <p className="font-medium text-[#1f2524]/70 text-sm sm:text-base leading-7">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};
