import React from "react";
import "./MarqueeTestimonials.css";

const TESTIMONIALS = [
  {
    id: 1,
    description:
      "Inalgo Technologies built our electric vehicle showcase and inquiry platform with fast load speeds and clean UI. Customer inquiries increased right after launch.",
    initials: "AG",
    name: "Operations Lead",
    role: "AI GREEN EV Technology",
    rating: 5,
  },
  {
    id: 2,
    description:
      "We shipped our web platform weeks earlier than planned. Inalgo handled architecture, responsive design, and deployment with clear communication throughout.",
    initials: "AT",
    name: "Arjun Tiwari",
    role: "Founder, Commerce Brand",
    rating: 5,
  },
  {
    id: 3,
    description:
      "Inalgo strikes the right balance between custom engineering and affordable pricing. Our custom lead CRM automated follow-ups across WhatsApp and web.",
    initials: "RK",
    name: "Rohit Kapoor",
    role: "Director, Logistics Solutions",
    rating: 5,
  },
  {
    id: 4,
    description:
      "The UI/UX and component structure make scaling our product effortless. Everything looks sharp on both mobile and desktop right out of the box.",
    initials: "SM",
    name: "Sneha Mishra",
    role: "Product Manager, SaaS Startup",
    rating: 5,
  },
  {
    id: 5,
    description:
      "Their team turned our rough concept into a working AI customer support assistant connected to our internal knowledge base in record time.",
    initials: "VP",
    name: "Vikram Pandey",
    role: "Co-Founder, FinTech Services",
    rating: 5,
  },
  {
    id: 6,
    description:
      "From technical SEO to performance tuning, Inalgo noticeably improved our organic traffic and conversion rate within the first quarter.",
    initials: "NK",
    name: "Neha Kulkarni",
    role: "Marketing Head, D2C Storefront",
    rating: 5,
  },
  {
    id: 7,
    description:
      "Reliable post-launch support and clean code ownership gave our internal team full confidence to keep expanding features.",
    initials: "DS",
    name: "Deepak Sharma",
    role: "CTO, EdTech Platform",
    rating: 5,
  },
  {
    id: 8,
    description:
      "Working with Inalgo transformed how we manage orders and inventory. The custom dashboard replaced three separate manual spreadsheets.",
    initials: "PR",
    name: "Priya Rao",
    role: "Operations Head, Retail Group",
    rating: 5,
  },
  {
    id: 9,
    description:
      "Transparent milestone pricing, fast turnaround, and strong attention to visual detail. Inalgo understands what growing businesses need.",
    initials: "MS",
    name: "Manish Singh",
    role: "Managing Partner, Real Estate",
    rating: 5,
  },
];

const COLUMNS = [
  { start: 0, end: 3, className: "marquee-column animate-scroll-up-1" },
  {
    start: 3,
    end: 6,
    className: "marquee-column marquee-column-2 animate-scroll-up-2",
  },
  {
    start: 6,
    end: 9,
    className: "marquee-column marquee-column-3 animate-scroll-up-3",
  },
];

function MarqueeTestimonials() {
  const renderCard = (testimonial, index) => (
    <article
      key={`${testimonial.id}-${index}`}
      className="mt-testimonial-card"
    >
      <div className="mt-card-top">
        <div className="mt-quote-icon" aria-hidden="true">
          <svg
            width="20"
            height="15"
            viewBox="0 0 21 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 13.056c.464 0 .91-.131 1.237-.364.329-.234.513-.55.513-.88v-3.73c0-.33-.184-.647-.513-.88C7.91 6.97 7.464 6.838 7 6.838c-.232 0-.455-.066-.619-.182-.164-.117-.256-.275-.256-.44v-.622c0-.33.184-.646.513-.879.328-.233.773-.364 1.237-.364.232 0 .455-.066.619-.182.164-.117.256-.275.256-.44V2.485c0-.165-.092-.323-.256-.44a1.1 1.1 0 0 0-.619-.181c-1.392 0-2.728.393-3.712 1.092-.985.7-1.538 1.649-1.538 2.638v6.218c0 .33.184.646.513.88.328.233.773.364 1.237.364zm9.83 0c.465 0 .91-.131 1.238-.364.328-.234.513-.55.513-.88v-3.73c0-.33-.184-.647-.513-.88-.328-.233-.773-.364-1.237-.364-.232 0-.455-.066-.619-.182-.164-.117-.256-.275-.256-.44v-.622c0-.33.184-.646.512-.879.329-.233.774-.364 1.238-.364.232 0 .454-.066.619-.182.164-.117.256-.275.256-.44V2.485c0-.165-.092-.323-.256-.44a1.1 1.1 0 0 0-.62-.181c-1.391 0-2.727.393-3.711 1.092-.985.7-1.538 1.649-1.538 2.638v6.218c0 .33.184.646.512.88.329.233.774.364 1.238.364z"
              stroke="#ff7829"
              strokeOpacity="0.9"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          className="mt-stars"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {"★".repeat(testimonial.rating)}
        </div>
      </div>

      <p className="mt-testimonial-text">“{testimonial.description}”</p>

      <div className="mt-testimonial-author">
        <div className="mt-author-avatar" aria-hidden="true">
          {testimonial.initials}
        </div>
        <div className="mt-author-details">
          <p className="mt-author-name">{testimonial.name}</p>
          <p className="mt-author-company">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );

  return (
    <div className="marquee-testimonials-section">
      <div className="marquee-container">
        <div className="marquee-wrapper">
          <div className="marquee-grid">
            {COLUMNS.map((col, colIndex) => {
              const slice = TESTIMONIALS.slice(col.start, col.end);
              return (
                <div key={colIndex} className={col.className}>
                  {[...slice, ...slice].map((testimonial, index) =>
                    renderCard(testimonial, index)
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarqueeTestimonials;