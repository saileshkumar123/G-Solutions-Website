import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { stagger, useReducedMotion, type Variants } from 'motion/react';
import * as m from 'motion/react-m';
import { Fragment, type PointerEvent, useRef, useState } from 'react';
import { Backdrop } from '../components/Backdrop';
import { WhatsAppIcon } from '../components/BrandIcons';
import { Button } from '../components/Button';
import { Parallax } from '../components/Parallax';
import { Photo } from '../components/Photo';
import { TypedText } from '../components/TypedText';
import { contact, whatsappUrl } from '../config/contact';
import { type HeroSlide, heroSlides } from '../data/heroSlides';
import { CRESCENT_PATH, CRESCENT_VIEW_BOX } from '../lib/crescent';
import { cx } from '../lib/cx';
import { ease } from '../lib/motion';
import styles from './HomeHero.module.css';

const SLIDE_SECONDS = 5;
const SWIPE_DISTANCE = 45;

/** The old text clears first, then the new words and buttons rise in one after another. */
const copy: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.25 } },
  visible: {
    opacity: 1,
    transition: { duration: 0.01, delay: 0.25, delayChildren: stagger(0.045, { startDelay: 0.25 }) },
  },
};

// The starting position is part of `visible`, so a slide that left upwards still enters from below.
const word: Variants = {
  hidden: { opacity: 0, y: '-0.3em', transition: { duration: 0.25 } },
  visible: { opacity: 1, y: ['0.55em', '0em'], rotate: [3, 0], transition: { duration: 0.55, ease } },
};

const block: Variants = {
  hidden: { opacity: 0, y: -8, transition: { duration: 0.25 } },
  visible: { opacity: 1, y: [22, 0], transition: { duration: 0.6, ease } },
};

/** The new photo fades in over the old one, which stays until it is covered. */
const photo: Variants = {
  hidden: { opacity: 0, zIndex: 0, transition: { duration: 0.1, delay: 0.8 } },
  visible: { opacity: 1, zIndex: 1, scale: [1.14, 1], transition: { duration: 0.9, ease, zIndex: { duration: 0 } } },
};

/** Home page hero: six slides that change on their own, by button, by dot or by swipe. */
export function HomeHero() {
  const reducedMotion = useReducedMotion();
  // `turn` counts slide changes in either direction and drives the crescent.
  const [{ index, turn }, setSlide] = useState({ index: 0, turn: 0 });
  // Visitors who ask for less motion start paused, and can still press play.
  const [isPaused, setIsPaused] = useState(Boolean(reducedMotion));
  // True while a visitor is about to use a button, so it cannot change under them.
  const [isHeld, setIsHeld] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const step = (direction: 1 | -1) =>
    setSlide((current) => ({
      index: (current.index + direction + heroSlides.length) % heroSlides.length,
      turn: current.turn + direction,
    }));

  const goTo = (target: number) =>
    setSlide((current) =>
      target === current.index
        ? current
        : { index: target, turn: current.turn + (target > current.index ? 1 : -1) },
    );

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.pointerType === 'mouse' ? null : { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!swipeStart.current) return;
    const x = event.clientX - swipeStart.current.x;
    const y = event.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(x) > SWIPE_DISTANCE && Math.abs(x) > Math.abs(y)) step(x < 0 ? 1 : -1);
  };

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label={`${contact.company} services`}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (swipeStart.current = null)}
    >
      <Backdrop />
      <div className={cx('container', styles.grid)}>
        <div className={styles.copy}>
          <div className={styles.mottoBadge}>
            <span className={styles.mottoDot} aria-hidden="true" />
            <TypedText text={contact.motto} className={styles.motto} />
          </div>

          {/* All slides share one grid cell, so the tallest sets the height and nothing below moves. */}
          <div
            className={styles.stack}
            aria-live={isPaused ? 'polite' : 'off'}
            onFocus={(event) => setIsHeld(event.target.matches(':focus-visible'))}
            onBlur={() => setIsHeld(false)}
          >
            {heroSlides.map((slide, position) => (
              <SlideCopy
                key={slide.image}
                slide={slide}
                position={position}
                isActive={position === index}
                onHold={setIsHeld}
              />
            ))}
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={cx(styles.control, styles.arrow)}
              aria-label="Previous slide"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <div className={styles.dots}>
              {heroSlides.map(({ image, title, accent }, position) => (
                <button
                  key={image}
                  type="button"
                  className={styles.dot}
                  aria-label={`Slide ${position + 1}: ${title} ${accent}`}
                  aria-current={position === index}
                  onClick={() => goTo(position)}
                >
                  <span className={styles.track}>
                    {/* This bar is also the timer: when it is full, the next slide appears. */}
                    {position === index && (
                      <span
                        key={turn}
                        className={styles.progress}
                        style={{
                          animationDuration: `${SLIDE_SECONDS}s`,
                          animationPlayState: isPaused || isHeld ? 'paused' : 'running',
                        }}
                        onAnimationEnd={() => step(1)}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className={cx(styles.control, styles.arrow)}
              aria-label="Next slide"
              onClick={() => step(1)}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.control}
              aria-label={isPaused ? 'Play slides' : 'Pause slides'}
              onClick={() => setIsPaused((paused) => !paused)}
            >
              {isPaused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <Parallax className={styles.visual}>
          <div className={styles.photos}>
            {heroSlides.map(({ image }, position) => (
              <m.div
                key={image}
                className={styles.photo}
                variants={photo}
                initial="hidden"
                animate={position === index ? 'visible' : 'hidden'}
                aria-hidden={position !== index}
              >
                <Photo name={image} sizes="(min-width: 1360px) 38rem, (min-width: 768px) 45vw, 16rem" priority={position === 0} />
              </m.div>
            ))}
          </div>
          {/* The crescent from the G³ logo makes one full turn with each slide. */}
          <m.svg
            className={styles.crescent}
            viewBox={CRESCENT_VIEW_BOX}
            aria-hidden="true"
            initial={{ opacity: 0, rotate: 70 }}
            animate={{ opacity: 1, rotate: turn * 360 }}
            transition={{ duration: 1.2, ease }}
          >
            <defs>
              <linearGradient id="crescent-gold" x1="0.7" y1="0" x2="0.3" y2="1">
                <stop offset="0" stopColor="#8a6417" />
                <stop offset="0.45" stopColor="#e0bd6b" />
                <stop offset="1" stopColor="#bd9135" />
              </linearGradient>
            </defs>
            <path d={CRESCENT_PATH} fill="url(#crescent-gold)" />
          </m.svg>
        </Parallax>
      </div>
    </section>
  );
}

interface SlideCopyProps {
  slide: HeroSlide;
  position: number;
  isActive: boolean;
  onHold: (isHeld: boolean) => void;
}

function SlideCopy({ slide, position, isActive, onHold }: SlideCopyProps) {
  const { title, accent, text, primary, secondary, topic } = slide;
  const Heading = position === 0 ? 'h1' : 'h2';

  return (
    <m.div
      className={styles.slide}
      variants={copy}
      initial="hidden"
      animate={isActive ? 'visible' : 'hidden'}
      role="group"
      aria-roledescription="slide"
      aria-label={`${position + 1} of ${heroSlides.length}`}
      inert={!isActive}
    >
      <Heading className={styles.title}>
        <Words text={title} />{' '}
        <span className={styles.accent}>
          <Words text={accent} />
        </span>
      </Heading>
      <m.p variants={block} className={styles.text}>
        {text}
      </m.p>
      <m.div
        variants={block}
        className={styles.actions}
        onPointerEnter={(event) => event.pointerType === 'mouse' && onHold(true)}
        onPointerLeave={() => onHold(false)}
      >
        <Button to={primary.to}>{primary.label}</Button>
        <Button to={secondary.to} variant="outlineLight">
          {secondary.label}
        </Button>
        <span className={styles.whatsapp}>
          <Button
            href={whatsappUrl(`Hello ${contact.company}, I would like to discuss ${topic}.`)}
            variant="outlineLight"
          >
            <WhatsAppIcon size={18} /> WhatsApp Us
          </Button>
        </span>
      </m.div>
    </m.div>
  );
}

/** Real spaces stay between the words, so the heading wraps and reads as normal text. */
function Words({ text }: { text: string }) {
  return text.split(' ').map((part, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <m.span variants={word} className={styles.word}>
        {part}
      </m.span>
    </Fragment>
  ));
}
