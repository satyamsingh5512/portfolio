"use client";

import { ctaConfig } from "@/config/CTA";
import { useHapticFeedback } from "@/hooks/use-haptic-feedback";
import { canOptimizeImage } from "@/lib/image";
import Image from "next/image";

import FadeIn from "../animations/FadeIn";
import Container from "../common/Container";

interface CallToActionProps {
  profileImage?: string;
  profileAlt?: string;
  linkText?: string;
  emailAddress?: string;
  preText?: string;
  /** Cal.com path (`user/event`) or full booking URL. Empty = email instead. */
  calLink?: string;
}

function toBookingUrl(calLink: string): string {
  return /^https?:\/\//.test(calLink)
    ? calLink
    : `https://cal.com/${calLink.replace(/^\/+/, "")}`;
}

export default function CTA({
  profileImage = ctaConfig.profileImage,
  profileAlt = ctaConfig.profileAlt,
  linkText = ctaConfig.linkText,
  emailAddress = ctaConfig.emailAddress,
  preText = ctaConfig.preText,
  calLink = "",
}: CallToActionProps) {
  const { triggerHaptic, isMobile } = useHapticFeedback();

  const handleButtonClick = () => {
    if (isMobile()) {
      triggerHaptic("medium");
    }
    if (calLink) {
      window.open(toBookingUrl(calLink), "_blank", "noopener,noreferrer");
      return;
    }
    const params = new URLSearchParams({
      subject: ctaConfig.emailSubject,
      body: ctaConfig.emailBody,
    });
    // URLSearchParams encodes spaces as "+", which mail clients show literally.
    window.location.href = `mailto:${emailAddress}?${params
      .toString()
      .replace(/\+/g, "%20")}`;
  };

  return (
    <>
      <FadeIn>
        <Container className="mt-12 rounded-md border border-dashed border-black/20 py-6 sm:mt-20 sm:py-8 dark:border-white/10">
          <div className="mt-4 flex w-full flex-col px-2 pb-6 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:pb-8">
            <p className="mb-4 text-center text-sm opacity-80 sm:mb-3 sm:text-left sm:text-base md:text-xl">
              {preText}
            </p>
            <div className="mt-3 flex w-full justify-center sm:mt-0 sm:w-auto sm:justify-end">
              <button
                type="button"
                aria-label={
                  calLink
                    ? `${linkText} (opens in a new tab)`
                    : `${linkText} — email ${emailAddress}`
                }
                className="group inline-flex min-h-11 cursor-pointer items-center self-end rounded-md border border-dashed border-black/20 bg-black/5 px-2 py-1 text-xs text-black shadow-[0_0_5px_rgba(0,0,0,0.1)] transition-all sm:text-sm dark:border-white/30 dark:bg-white/15 dark:text-white dark:shadow-[0_0_5px_rgba(255,255,255,0.1)]"
                onClick={handleButtonClick}
              >
                <span className="relative z-20 flex items-center gap-2 transition-all duration-300 group-hover:gap-8">
                  {profileImage && (
                    <span className="block h-5 w-5 flex-shrink-0 overflow-hidden rounded-full">
                      <Image
                        alt={profileAlt}
                        width={20}
                        height={20}
                        className="h-full w-full object-cover"
                        src={profileImage}
                        unoptimized={!canOptimizeImage(profileImage)}
                        style={{ color: "transparent" }}
                      />
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute left-[24px] flex -translate-x-full transform items-center gap-0 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3 w-3"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M5 12h14"></path>
                      <path d="M12 5v14"></path>
                    </svg>
                    <span className="mr-2 ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[8px] dark:bg-white/10">
                      You
                    </span>
                  </span>
                  <span className="relative ml-0 block text-sm font-bold whitespace-nowrap transition-all duration-300 group-hover:ml-4">
                    {linkText}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </Container>
      </FadeIn>
    </>
  );
}
