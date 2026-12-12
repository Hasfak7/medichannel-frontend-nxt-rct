"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LandingMetrics from "@/components/common/landing-metrics";
import PublicNotices from "@/components/common/public-notices";

const HERO_SLIDE_INTERVAL_MS = 10_000;
const HERO_SLIDE_LABELS = [
  "Connected hospital care",
  "Digital queue check-in",
  "Online video consultation",
  "Specialist family care",
];

function HeroSlide({
  src,
  alt,
  active,
  priority = false,
}: {
  src: string;
  alt: string;
  active: boolean;
  priority?: boolean;
}) {
  return (
    <div
      className={`landing-hero__slide${active ? " landing-hero__slide--active" : ""}`}
      aria-hidden={!active}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 900px) 94vw, 52vw"
        priority={priority}
      />
    </div>
  );
}

export default function PublicLanding() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDE_LABELS.length);
    }, HERO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeSlide]);

  return (
    <>
      <section className="landing-hero">
        <div className="landing-hero__inner">
          <div className="landing-hero__grid">
            <div className="landing-hero__copy">
              <p className="landing-welcome">
                <span aria-hidden="true" />
                Welcome to Lanka Care Hospital, Colombo
              </p>
              <h1>
                Your doctor, <span>one tap away</span>
              </h1>
              <p className="landing-hero__description">
                We’re glad you’re here. Book a visit, follow your number live,
                or chat with your doctor online, so you spend less time waiting
                and more time feeling better.
              </p>
              <div className="landing-hero__actions">
                <Link className="landing-primary-action" href="/doctors">
                  Find a doctor <span aria-hidden="true">→</span>
                </Link>
                <Link className="login-button" href="/login">
                  Log in to book
                </Link>
              </div>
              <p className="landing-register-prompt">
                New here? <Link href="/register">Create a free account</Link> —
                it only takes a minute.
              </p>
              <p className="landing-quick-access">
                Search doctors and sessions, see numbers left live, read{" "}
                <Link href="/notices">notices</Link>,{" "}
                <Link href="/register">register</Link>,{" "}
                <Link href="/login">log in</Link>.
              </p>
              <ul className="landing-benefits">
                <li>
                  <span aria-hidden="true">✓</span>Free to join
                </li>
                <li>
                  <span aria-hidden="true">✓</span>No phone queues
                </li>
              </ul>
            </div>

            <figure className="landing-hero__image-frame">
              <div className="landing-hero__image">
                <HeroSlide
                  src="/images/hero-doctor-1000.jpg"
                  alt="A smiling doctor talking with a patient, with MediChannel connecting hospitals, clinics, laboratories and patients"
                  active={activeSlide === 0}
                  priority
                />
                <HeroSlide
                  src="/images/hero-queue-digital.jpg"
                  alt="A hospital coordinator helping a patient check in with digital queue tickets at Lanka Care Hospital"
                  active={activeSlide === 1}
                />
                <HeroSlide
                  src="/images/hero-online-consultation.jpg"
                  alt="A smiling doctor conducting a live online video consultation with a patient"
                  active={activeSlide === 2}
                />
                <HeroSlide
                  src="/images/hero-specialist-care.jpg"
                  alt="A specialist doctor walking a patient and family member through a digital care plan"
                  active={activeSlide === 3}
                />
                <div
                  className="landing-hero__dots"
                  role="group"
                  aria-label="Hero showcase slides"
                >
                  {HERO_SLIDE_LABELS.map((label, index) => (
                    <button
                      key={label}
                      type="button"
                      className={`landing-hero__dot${
                        activeSlide === index ? " landing-hero__dot--active" : ""
                      }`}
                      aria-label={`Show slide ${index + 1}: ${label}`}
                      aria-pressed={activeSlide === index}
                      onClick={() => setActiveSlide(index)}
                    />
                  ))}
                </div>
              </div>
            </figure>
          </div>

          <LandingMetrics />
          <PublicNotices />
        </div>
      </section>

      <section className="landing-how" aria-labelledby="landing-how-title">
        <div className="landing-how__heading">
          <h2 id="landing-how-title">How it works</h2>
          <p>Three simple steps to see your doctor.</p>
        </div>
        <div className="landing-how__steps">
          {[
            [
              "1",
              "Book in minutes",
              "Choose a doctor and a time. Get your number instantly.",
            ],
            [
              "2",
              "Follow your queue",
              "See who is being called now. We’ll alert you when your turn is near.",
            ],
            [
              "3",
              "Talk to a doctor",
              "Join your consultation when it’s your turn and get the care you need.",
            ],
          ].map(([number, title, description]) => (
            <article className="landing-step-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
