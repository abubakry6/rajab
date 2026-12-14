"use client";

import React, { useEffect, useState } from "react";
import { ambientAudio } from "@/utils/audioEngine";
import { OpeningInvitation } from "@/components/OpeningInvitation";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CountdownSection } from "@/components/CountdownSection";
import { AboutSection } from "@/components/AboutSection";
import { SpeakersSection } from "@/components/SpeakersSection";
import { EventDetailsSection } from "@/components/EventDetailsSection";
import { LocationSection } from "@/components/LocationSection";
import { RsvpSection } from "@/components/RsvpSection";
import { GallerySection } from "@/components/GallerySection";
import { FooterSection } from "@/components/FooterSection";
import { AudioPlayerButton } from "@/components/AudioPlayerButton";

export function InvitationClient() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get("to") || params.get("tamu");
    if (toParam && toParam.trim().length > 0) {
      setGuestName(toParam.trim());
    }
  }, []);

  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  const handleOpenInvitation = async () => {
    setIsOpened(true);
    const started = await ambientAudio.start();
    setIsPlaying(started);
  };

  const handleToggleAudio = async () => {
    if (isPlaying) {
      ambientAudio.stop();
      setIsPlaying(false);
    } else {
      const started = await ambientAudio.start();
      setIsPlaying(started);
    }
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-emerald-950">
      <OpeningInvitation
        isOpen={isOpened}
        guestName={guestName}
        onOpen={handleOpenInvitation}
      />

      {isOpened && (
        <>
          <Navbar />
          <AudioPlayerButton isPlaying={isPlaying} onToggle={handleToggleAudio} />
        </>
      )}

      <main>
        <HeroSection />
        <CountdownSection />
        <AboutSection />
        <SpeakersSection />
        <EventDetailsSection />
        <LocationSection />
        <RsvpSection defaultGuestName={guestName} />
        <GallerySection />
      </main>

      <FooterSection />
    </div>
  );
}
