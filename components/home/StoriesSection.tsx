"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { stories } from "@/data/home";

export function StoriesSection() {
  const [activeStory, setActiveStory] = useState(0);

  const goToStory = (index: number) => {
    setActiveStory((index + stories.length) % stories.length);
  };

  return (
    <section
      id="stories"
      className="stories-section theme-section relative scroll-mt-[88px] overflow-hidden py-20 md:scroll-mt-[96px] md:py-24"
    >
      <div className="floral-outline floral-outline-stories" aria-hidden="true" />
      <div className="section-shell relative z-10">
        <FadeIn className="mx-auto max-w-xl text-center">
          <SectionLabel className="text-center">Stories</SectionLabel>
          <h2 className="section-heading">
            Real Stories.
            <br />
            Real Impact.
          </h2>
        </FadeIn>

        <div className="story-card-grid mt-12">
          {stories.map((story, index) => (
            <FadeIn
              key={story.title}
              staggerIndex={index}
              className={`story-card-reveal ${activeStory === index ? "is-active" : ""}`}
            >
              <article className="story-card group">
                <div className="story-card-image">
                  <Image
                    src="/images/ArtHero.png"
                    alt=""
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 38vw, 230px"
                    className="object-cover"
                    style={{ objectPosition: story.imagePosition }}
                  />
                  <div className="story-card-image-tint" aria-hidden="true" />
                </div>
                <div className="story-card-copy">
                  <span className="story-tag">{story.tag}</span>
                  <blockquote className="font-display">"{story.quote}"</blockquote>
                  <p>- {story.person}</p>
                  <a href="#stories" aria-label={`Read ${story.person}'s story`}>
                    <span>Read their story</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="story-mobile-controls" staggerIndex={1}>
          <button
            type="button"
            aria-label="Previous story"
            onClick={() => goToStory(activeStory - 1)}
          >
            <svg viewBox="0 0 28 18" aria-hidden="true">
              <path d="M10 1 2 9l8 8M3 9h23" />
            </svg>
          </button>
          <div className="story-mobile-dots" aria-label="Story slides">
            {stories.map((story, index) => (
              <button
                key={story.title}
                type="button"
                aria-label={`Show story ${index + 1}`}
                aria-current={activeStory === index}
                onClick={() => goToStory(index)}
              />
            ))}
          </div>
          <button type="button" aria-label="Next story" onClick={() => goToStory(activeStory + 1)}>
            <svg viewBox="0 0 28 18" aria-hidden="true">
              <path d="M18 1l8 8-8 8M25 9H2" />
            </svg>
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
