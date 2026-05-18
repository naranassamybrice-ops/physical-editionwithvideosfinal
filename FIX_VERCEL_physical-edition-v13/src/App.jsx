import React, { useEffect, useMemo, useState } from 'react';

const VIDEO_ASSETS = {
  jayz: '/assets/jayz-makingof.mp4',
  serena: '/assets/serena-makingof.mp4',
};

const ASSETS = {
  jayz: 'https://i.imgur.com/vuETHhi.jpeg',
  eddie: 'https://i.imgur.com/huxSYRg.jpeg',
  serena: 'https://i.imgur.com/dp5zYxk.jpeg',
  blackstreet: 'https://i.imgur.com/EO5XMX2.jpeg',
  blackstreetDraft: 'https://i.imgur.com/MLEYhxZ.jpeg',
  timberlandCloseup: 'https://i.imgur.com/4kLMEyi.jpeg',
  jayzFallbackVideo: 'https://i.imgur.com/vuETHhi.jpeg',
  serenaFallbackVideo: 'https://i.imgur.com/dp5zYxk.jpeg',
  eddieMakingOf: 'https://i.imgur.com/B3oU2i8.jpeg',
};

const artworks = [
  {
    id: 'jayz',
    vertical: 'Music',
    partner: 'Spotify',
    title: 'JAY-Z — Physical Edition',
    shortTitle: 'JAY-Z',
    label: 'MUSIC / SPOTIFY',
    color: '#16a34a',
    textColor: '#06140a',
    image: ASSETS.jayz,
    makingOfImage: ASSETS.jayzFallbackVideo,
    video: VIDEO_ASSETS.jayz,
    subtitle: 'authorship, legacy and cultural power',
    reason:
      'Yann chose JAY-Z because he embodies authorship, strategic vision, ambition and cultural power — an artist whose work shaped music, business and modern self-definition.',
    anecdote:
      'The piece opens a conversation about artists who become more than performers: they become entrepreneurs, symbols and long-term cultural institutions.',
    chips: ['VOICE-OVER', 'CULTURAL ANECDOTES', 'STUDIO MAKING-OF', 'ALBUM REFERENCES'],
    partnerCopy: 'Play catalog • discover context',
    tags: ['DISCOGRAPHY', 'CREATIVE PROCESS', 'CULTURAL LEGACY'],
  },
  {
    id: 'eddie',
    vertical: 'Movies',
    partner: 'Netflix',
    title: 'Eddie Murphy — Physical Edition',
    shortTitle: 'Eddie Murphy',
    label: 'MOVIES / NETFLIX',
    color: '#e50914',
    textColor: '#fff',
    image: ASSETS.eddie,
    makingOfImage: ASSETS.eddieMakingOf,
    video: '',
    subtitle: 'comedy, cinema and Black entertainment legacy',
    reason:
      'Yann chose Eddie Murphy because his career connects stand-up, cinema, charisma and global pop culture impact — entertainment as cultural power.',
    anecdote:
      'The work reframes Eddie Murphy not only as a comedian, but as one of the defining entertainment architects of modern Black cinema.',
    chips: ['SCENE REFERENCES', 'CAREER TIMELINE', 'MAKING-OF', 'CULTURAL IMPACT'],
    partnerCopy: 'Browse films • discover legacy',
    tags: ['FILMOGRAPHY', 'CULTURAL IMPACT', 'CAREER TIMELINE'],
    filmTiles: ['Beverly Hills Cop', 'Coming to America', 'Raw'],
  },
  {
    id: 'serena',
    vertical: 'Sport',
    partner: 'Nike',
    title: 'Serena Williams — Physical Edition',
    shortTitle: 'Serena Williams',
    label: 'SPORT / NIKE',
    color: '#111111',
    textColor: '#fff',
    image: ASSETS.serena,
    makingOfImage: ASSETS.serenaFallbackVideo,
    video: VIDEO_ASSETS.serena,
    subtitle: 'performance, dominance and legacy',
    reason:
      'Yann chose Serena because she represents excellence under pressure: sport, style, identity, dominance and global cultural influence in one figure.',
    anecdote:
      'The work positions Serena as a cultural icon beyond trophies — a visual symbol of power, discipline and self-definition.',
    chips: ['PERFORMANCE ARCHIVE', 'VOICE NARRATION', 'LEGACY TIMELINE', 'MAKING-OF'],
    partnerCopy: 'Explore performance • style • legacy',
    tags: ['PERFORMANCE ARCHIVE', 'TRAINING MINDSET', 'LEGACY'],
  },
  {
    id: 'blackstreet',
    vertical: 'Fashion',
    partner: 'Timberland',
    title: 'Blackstreet — Physical Edition',
    shortTitle: 'Blackstreet',
    label: 'FASHION / TIMBERLAND',
    color: '#9b5a2e',
    textColor: '#fff',
    image: ASSETS.blackstreet,
    makingOfImage: ASSETS.blackstreetDraft,
    video: '',
    subtitle: 'style, identity and fashion culture',
    reason:
      'Yann chose Blackstreet because the group represents a precise R&B era where sound, silhouette and streetwear became one cultural language.',
    anecdote:
      'The fashion layer reframes Timberland not only as a product, but as a cultural marker connected to music, identity and urban style codes.',
    chips: ['FASHION STORY', 'MATERIALS', 'BRAND CULTURE', 'BOOT DETAIL'],
    partnerCopy: 'Explore style • identity • fashion culture',
    tags: ['FASHION STORY', 'MATERIALS', 'BRAND CULTURE'],
  },
];

const steps = [
  { id: 'intro', label: 'Intro', title: 'Cultural OS', duration: 4200 },
  { id: 'universe', label: 'Universe', title: 'Four Verticals', duration: 5200 },
  { id: 'scan', label: 'Scan', title: 'Artwork Recognition', duration: 5200 },
  { id: 'reveal', label: 'Reveal', title: 'Artwork Unlocked', duration: 4200 },
  { id: 'experience', label: 'Experience', title: 'Experience Layer', duration: 6200 },
  { id: 'makingof', label: 'Making-of', title: 'Making-of Video', duration: 5400 },
  { id: 'partner', label: 'Partner', title: 'Partner Layer', duration: 6200 },
  { id: 'memory', label: 'Memory', title: 'Memory Pass', duration: 4800 },
  { id: 'proof', label: 'Proof', title: 'Operator Proof', duration: 6200 },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

function clampOneLineStyle() {
  return {
    display: '-webkit-box',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  };
}

function PhoneFrame({ children }) {
  return (
    <div className="mx-auto h-[80svh] max-h-[760px] min-h-[590px] w-[min(91vw,395px)] rounded-[2.45rem] bg-black p-2 shadow-[0_34px_90px_rgba(0,0,0,0.22)] md:h-[760px] md:w-[395px] md:rounded-[3.1rem] md:p-3">
      <div className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-[#f6f0e7] md:rounded-[2.55rem]">
        <div className="flex h-8 shrink-0 items-center justify-center md:h-10">
          <div className="h-1.5 w-20 rounded-full bg-stone-300" />
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  );
}

function Pill({ children, color = '#9b5a2e', active = false }) {
  return (
    <div
      className={classNames(
        'inline-flex rounded-full px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.25em] shadow-sm',
        active ? 'bg-black text-white' : 'bg-white'
      )}
      style={{ color: active ? '#fff' : color }}
    >
      {children}
    </div>
  );
}

function Img({ src, alt, className = '' }) {
  return <img src={src} alt={alt} className={classNames('h-full w-full object-cover', className)} draggable={false} />;
}

function VideoCard({ artwork }) {
  const hasVideo = Boolean(artwork.video);
  return (
    <div className="relative mt-3 overflow-hidden rounded-[1.45rem] bg-black shadow-sm">
      {hasVideo ? (
        <video
          className="h-56 w-full object-cover md:h-64"
          src={artwork.video}
          muted
          autoPlay
          loop
          playsInline
          poster={artwork.makingOfImage}
        />
      ) : (
        <Img src={artwork.makingOfImage} alt={`${artwork.shortTitle} making of`} className="h-56 md:h-64" />
      )}
      <div className="pointer-events-none absolute inset-0 bg-black/18" />
      {!hasVideo && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-black shadow-lg">
          ▶
        </div>
      )}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-2xl bg-black/65 p-3 text-white backdrop-blur">
        <div className="text-[10px] font-black uppercase tracking-[0.24em] text-white/55">Video layer</div>
        <div className="mt-1 text-[13px] font-semibold md:text-sm">
          {artwork.id === 'jayz' ? 'studio process / objects / memory' : artwork.id === 'serena' ? 'materials / painting / detail' : 'studio / materials / process'}
        </div>
      </div>
    </div>
  );
}

function IntroScreen({ goNext }) {
  return (
    <div className="flex min-h-full flex-col justify-between px-4 pb-5 pt-3 text-black md:px-5 md:pb-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Pill color="#777">Physical Edition</Pill>
          <div className="text-[10px] font-bold text-stone-400">Demo Day Preview</div>
        </div>
        <h1 className="mt-6 text-[2.25rem] font-black leading-[0.9] tracking-[-0.08em] md:text-[2.9rem]">
          Not a museum app.
          <br />A culture operating layer.
        </h1>
        <p className="mt-3 text-[14px] leading-6 text-stone-600">
          Scan an artwork. Unlock its story, sound, making-of, memory and sponsor layer.
        </p>
      </div>
      <div className="space-y-3">
        <div className="rounded-[1.45rem] bg-white p-4 shadow-sm">
          <div className="text-[13px] font-black">The category exists. The taste does not.</div>
          <p className="mt-2 text-[13px] leading-5 text-stone-500">
            Physical Edition makes visitor technology cultural, desirable and scalable across entertainment.
          </p>
        </div>
        <button onClick={goNext} className="w-full rounded-2xl bg-black py-3.5 text-sm font-black uppercase tracking-[0.08em] text-white">
          Start product flow
        </button>
      </div>
    </div>
  );
}

function UniverseScreen({ setSelectedIndex, goScan }) {
  return (
    <div className="min-h-full px-4 pb-4 pt-3 text-black md:px-5 md:pb-5">
      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#9b5a2e]">Entertainment Universe</div>
      <h2 className="mt-3 text-[2.05rem] font-black leading-[0.92] tracking-[-0.08em] md:text-[2.2rem]">
        One system. Four cultural worlds.
      </h2>
      <p className="mt-3 text-[14px] leading-6 text-stone-600">
        Music, movies, sport and fashion become interactive cultural objects inside the same companion logic.
      </p>
      <div className="mt-4 space-y-2.5">
        {artworks.map((artwork, index) => (
          <button
            key={artwork.id}
            onClick={() => {
              setSelectedIndex(index);
              goScan();
            }}
            className="w-full text-left"
          >
            <div className="flex items-center gap-3 rounded-[1.45rem] bg-white p-2.5 shadow-sm transition hover:scale-[0.99]">
              <div className="h-[74px] w-[74px] shrink-0 overflow-hidden rounded-[1rem] bg-stone-200">
                <Img src={artwork.image} alt={artwork.title} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[9px] font-black uppercase tracking-[0.28em]" style={{ color: artwork.color }}>
                  {artwork.label}
                </div>
                <div className="mt-1 text-[0.96rem] font-black leading-[1.02] tracking-[-0.03em]">{artwork.title}</div>
                <div className="mt-1 text-[13px] leading-5 text-stone-500" style={clampOneLineStyle()}>{artwork.subtitle}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ScanScreen({ artwork, scanPhase, goNext }) {
  const recognized = scanPhase >= 2;
  const status = scanPhase === 0 ? 'Scanning…' : scanPhase === 1 ? 'Analyzing visual signature…' : 'Match found';

  return (
    <div className="min-h-full px-4 pb-5 pt-3 text-black md:px-5 md:pb-6">
      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#9b5a2e]">Artwork Recognition</div>
      <h2 className="mt-3 text-[2.1rem] font-black leading-[0.92] tracking-[-0.08em]">Point. Scan. Unlock.</h2>
      <p className="mt-3 text-[14px] leading-6 text-stone-600">
        The camera recognizes the physical work and launches the dedicated cultural experience.
      </p>
      <div className="mt-4 rounded-[1.6rem] bg-black p-2.5 shadow-sm">
        <div className="relative h-72 overflow-hidden rounded-[1.2rem] bg-stone-200 md:h-[300px]">
          <Img src={artwork.image} alt={artwork.title} />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-5 rounded-[1.1rem] border-2 border-white/95" />
          <div className="absolute left-8 right-8 top-[20%] h-0.5 animate-[scanline_1.55s_linear_infinite] bg-white shadow-[0_0_24px_rgba(255,255,255,1)]" />
          <div className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-2 text-[8px] font-black uppercase tracking-[0.18em] text-white backdrop-blur">
            Camera active
          </div>
          <div
            className="absolute right-3 top-3 rounded-full px-3 py-2 text-[8px] font-black uppercase tracking-[0.18em] backdrop-blur"
            style={{ backgroundColor: recognized ? artwork.color : 'rgba(0,0,0,0.65)', color: recognized ? artwork.textColor : '#fff' }}
          >
            {status}
          </div>
          <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-black/72 p-3 text-white backdrop-blur">
            <div className="text-[9px] font-black uppercase tracking-[0.2em] text-white/55">
              {recognized ? 'Recognized artwork' : 'Recognition in progress'}
            </div>
            <div className="mt-1 text-[13px] font-bold">{recognized ? artwork.title : 'Hold camera on artwork'}</div>
          </div>
        </div>
      </div>
      <button
        onClick={goNext}
        className="mt-4 w-full rounded-2xl py-3.5 text-[13px] font-black uppercase tracking-[0.08em]"
        style={{ backgroundColor: recognized ? artwork.color : '#111', color: recognized ? artwork.textColor : '#fff' }}
      >
        {recognized ? 'Open dedicated experience' : 'Scanning artwork…'}
      </button>
    </div>
  );
}

function RevealScreen({ artwork, goNext }) {
  return (
    <div className="relative min-h-full bg-black text-white">
      <div className="absolute inset-0">
        <Img src={artwork.image} alt={artwork.title} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
      <div className="absolute bottom-5 left-4 right-4">
        <div
          className="mb-2 inline-flex rounded-full px-3 py-2 text-[9px] font-black uppercase tracking-[0.22em]"
          style={{ backgroundColor: artwork.color, color: artwork.textColor }}
        >
          {artwork.vertical} unlocked
        </div>
        <h2 className="text-[2.05rem] font-black leading-[0.95] tracking-[-0.07em]">{artwork.title}</h2>
        <p className="mt-2 text-[13px] leading-5 text-white/75">{artwork.subtitle}</p>
        <button onClick={goNext} className="mt-4 rounded-2xl bg-white px-5 py-3 text-[13px] font-black uppercase tracking-[0.08em] text-black">
          Open experience layer
        </button>
      </div>
    </div>
  );
}

function ExperienceScreen({ artwork, goNext }) {
  return (
    <div className="min-h-full px-4 pb-5 pt-3 text-black md:px-5 md:pb-6">
      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#9b5a2e]">Experience Layer</div>
      <h2 className="mt-3 text-[2rem] font-black leading-[0.94] tracking-[-0.07em]">Not information. Cultural access.</h2>
      <div className="mt-4 space-y-3">
        <div className="rounded-[1.45rem] bg-white p-4 shadow-sm">
          <div className="text-[1rem] font-black tracking-[-0.03em]">Why Yann chose this work</div>
          <p className="mt-2 text-[14px] leading-6 text-stone-500">{artwork.reason}</p>
        </div>
        <div className="rounded-[1.45rem] bg-white p-4 shadow-sm">
          <div className="text-[1rem] font-black tracking-[-0.03em]">Cultural anecdote</div>
          <p className="mt-2 text-[14px] leading-6 text-stone-500">{artwork.anecdote}</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {artwork.chips.map((chip) => (
            <div key={chip} className="rounded-full bg-white px-3 py-3 text-center text-[10px] font-black uppercase tracking-[0.08em] shadow-sm">
              {chip}
            </div>
          ))}
        </div>
      </div>
      <button onClick={goNext} className="mt-4 w-full rounded-2xl bg-black py-3.5 text-sm font-black uppercase tracking-[0.08em] text-white">
        Watch making-of
      </button>
    </div>
  );
}

function MakingOfScreen({ artwork, goNext }) {
  return (
    <div className="min-h-full px-4 pb-5 pt-3 text-black md:px-5 md:pb-6">
      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#9b5a2e]">Making-of Video</div>
      <h2 className="mt-3 text-[2rem] font-black leading-[0.94] tracking-[-0.07em]">From studio process to cultural artifact.</h2>
      {artwork.id === 'blackstreet' ? (
        <div className="mt-4 space-y-3">
          <div className="overflow-hidden rounded-[1.45rem] bg-white p-2.5 shadow-sm">
            <div className="h-40 overflow-hidden rounded-[1rem] bg-stone-200">
              <Img src={ASSETS.blackstreetDraft} alt="Blackstreet draft making-of" />
            </div>
            <div className="mt-2 text-[13px] font-black">Studio draft</div>
          </div>
          <div className="overflow-hidden rounded-[1.45rem] bg-white p-2.5 shadow-sm">
            <div className="h-40 overflow-hidden rounded-[1rem] bg-stone-200">
              <Img src={ASSETS.timberlandCloseup} alt="Timberland close-up" />
            </div>
            <div className="mt-2 text-[13px] font-black">Boot close-up / fashion detail</div>
          </div>
        </div>
      ) : (
        <VideoCard artwork={artwork} />
      )}
      <button onClick={goNext} className="mt-4 w-full rounded-2xl bg-black py-3.5 text-sm font-black uppercase tracking-[0.08em] text-white">
        Continue to partner layer
      </button>
    </div>
  );
}

function PartnerScreen({ artwork, goNext }) {
  return (
    <div className="min-h-full px-4 pb-5 pt-3 text-black md:px-5 md:pb-6">
      <div className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: artwork.color }}>
        {artwork.vertical} Layer
      </div>
      <h2 className="mt-3 text-[2rem] font-black leading-[0.94] tracking-[-0.07em]">{artwork.shortTitle} experience layer.</h2>
      <div className="mt-4 overflow-hidden rounded-[1.45rem] bg-white p-2.5 shadow-sm">
        <div className="h-36 overflow-hidden rounded-[1rem] bg-stone-200">
          <Img src={artwork.image} alt={artwork.title} />
        </div>
      </div>
      <div className="mt-3 rounded-[1.45rem] p-4 shadow-sm" style={{ backgroundColor: artwork.color, color: artwork.textColor }}>
        <div className="text-[1.7rem] font-black leading-none tracking-[-0.055em]">Powered by {artwork.partner}</div>
        <p className="mt-2 text-[13px] leading-5 opacity-75">{artwork.partnerCopy}</p>
      </div>
      <div className="mt-3 rounded-[1.45rem] bg-white p-4 shadow-sm">
        <div className="text-[13px] font-black">Context unlocked</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {artwork.tags.map((tag) => (
            <div key={tag} className="rounded-full bg-[#f6f0e7] px-3 py-2 text-[9px] font-black uppercase tracking-[0.16em] text-stone-700">
              {tag}
            </div>
          ))}
        </div>
      </div>
      {artwork.id === 'eddie' && (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {artwork.filmTiles.map((film) => (
            <div key={film} className="flex h-20 items-end rounded-2xl bg-black p-2 text-[9px] font-black uppercase leading-tight tracking-[0.08em] text-white shadow-sm">
              {film}
            </div>
          ))}
        </div>
      )}
      <button onClick={goNext} className="mt-4 w-full rounded-2xl bg-black py-3.5 text-sm font-black uppercase tracking-[0.08em] text-white">
        Save memory pass
      </button>
    </div>
  );
}

function MemoryScreen({ artwork, goNext }) {
  return (
    <div className="min-h-full px-4 pb-5 pt-3 text-black md:px-5 md:pb-6">
      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#9b5a2e]">Memory Pass</div>
      <h2 className="mt-3 text-[2.05rem] font-black leading-[0.92] tracking-[-0.08em]">A visit people keep.</h2>
      <p className="mt-3 text-[14px] leading-6 text-stone-600">
        The visit becomes a saved digital object: artwork, story, making-of, partner layer and recap.
      </p>
      <div className="mt-4 rounded-[1.45rem] bg-white p-3 shadow-sm">
        <div className="h-36 overflow-hidden rounded-[1rem] bg-stone-200">
          <Img src={artwork.image} alt={artwork.title} />
        </div>
        <div className="mt-3 text-[1.05rem] font-black tracking-[-0.04em]">{artwork.vertical} Memory Pass</div>
        <p className="mt-1 text-[13px] leading-5 text-stone-500">1 artwork saved • 4 layers unlocked • {artwork.partner} layer added</p>
      </div>
      <button onClick={goNext} className="mt-4 w-full rounded-2xl bg-black py-3.5 text-sm font-black uppercase tracking-[0.08em] text-white">
        Show proof
      </button>
    </div>
  );
}

function ProofScreen({ restart }) {
  const metrics = [
    ['Visitors', '3,240'],
    ['Scan rate', '61%'],
    ['Avg session', '8m 04s'],
    ['CRM opt-in', '34%'],
    ['Sponsor recall', '71%'],
    ['Memory saves', '1,206'],
  ];

  return (
    <div className="min-h-full px-4 pb-5 pt-3 text-black md:px-5 md:pb-6">
      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#9b5a2e]">Operator Dashboard</div>
      <h2 className="mt-3 text-[2rem] font-black leading-[0.92] tracking-[-0.08em]">Proof across entertainment verticals.</h2>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {metrics.map(([label, value]) => (
          <div key={label} className="rounded-[1.2rem] bg-white p-3 shadow-sm">
            <div className="text-[8px] font-black uppercase tracking-[0.18em] text-stone-400">{label}</div>
            <div className="mt-1.5 text-[1.02rem] font-black tracking-[-0.04em]">{value}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-[1.45rem] bg-black p-4 text-white shadow-sm">
        <div className="text-[13px] font-black">Investor read</div>
        <p className="mt-2 text-[13px] leading-5 text-white/65">
          Music. Movies. Sport. Fashion. One companion system, multiple sponsor layers, measurable engagement and repeatable vertical logic.
        </p>
      </div>
      <button onClick={restart} className="mt-4 w-full rounded-2xl bg-white py-3.5 text-sm font-black uppercase tracking-[0.08em] text-black shadow-sm">
        Restart demo
      </button>
    </div>
  );
}

function CurrentScreen({ stepId, artwork, setSelectedIndex, setStepIndex, scanPhase }) {
  const goNext = () => setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  const goScan = () => setStepIndex(2);
  const restart = () => setStepIndex(0);

  if (stepId === 'intro') return <IntroScreen goNext={goNext} />;
  if (stepId === 'universe') return <UniverseScreen setSelectedIndex={setSelectedIndex} goScan={goScan} />;
  if (stepId === 'scan') return <ScanScreen artwork={artwork} scanPhase={scanPhase} goNext={goNext} />;
  if (stepId === 'reveal') return <RevealScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'experience') return <ExperienceScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'makingof') return <MakingOfScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'partner') return <PartnerScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'memory') return <MemoryScreen artwork={artwork} goNext={goNext} />;
  return <ProofScreen restart={restart} />;
}

export default function PhysicalEditionCompanionV13() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [scanPhase, setScanPhase] = useState(0);

  const current = steps[stepIndex];
  const artwork = artworks[selectedIndex];
  const progress = useMemo(() => ((stepIndex + 1) / steps.length) * 100, [stepIndex]);

  useEffect(() => {
    if (current.id !== 'scan') {
      setScanPhase(0);
      return undefined;
    }
    const t1 = setTimeout(() => setScanPhase(1), 1300);
    const t2 = setTimeout(() => setScanPhase(2), 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [current.id, selectedIndex]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setTimeout(() => {
      setStepIndex((prev) => (prev >= steps.length - 1 ? 0 : prev + 1));
    }, current.duration);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, current.duration]);

  return (
    <div className="min-h-[100svh] bg-[#f6f0e7] px-3 py-4 text-black md:min-h-screen md:p-8">
      <style>{`
        @keyframes scanline {
          0% { top: 18%; opacity: .35; }
          50% { opacity: 1; }
          100% { top: 76%; opacity: .35; }
        }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 grid gap-4 md:mb-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <div className="mb-3 inline-flex rounded-full bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#9b5a2e] shadow-sm md:text-xs">
              V13 — Investor Companion Demo
            </div>
            <h1 className="max-w-4xl text-[2.65rem] font-black leading-[0.88] tracking-[-0.085em] md:text-[5.25rem] lg:text-[5.6rem]">
              A culture operating layer for physical art.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 md:text-[15px] md:leading-7">
              Beautiful enough for art. Clear enough for investors. Built to show scan, experience, memory, sponsor proof and scale.
            </p>
          </div>
          <div className="rounded-[1.7rem] bg-white p-4 shadow-sm md:rounded-[2rem] md:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.28em] text-stone-400 md:text-xs">Current moment</div>
                <div className="mt-1 text-lg font-black md:text-xl">{current.title}</div>
              </div>
              <div className="rounded-full bg-black px-3 py-1 text-xs font-black text-white md:text-sm">
                {stepIndex + 1}/{steps.length}
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full bg-[#9b5a2e] transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setStepIndex(index)}
                  className={classNames(
                    'shrink-0 rounded-full px-3 py-2 text-[11px] font-black transition md:px-4 md:text-xs',
                    index === stepIndex ? 'bg-black text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  )}
                >
                  {step.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsPlaying((value) => !value)}
              className="mt-3 w-full rounded-2xl bg-[#f6f0e7] py-3 text-sm font-black text-stone-700"
            >
              {isPlaying ? 'Pause flow' : 'Play flow'}
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <PhoneFrame>
            <CurrentScreen
              stepId={current.id}
              artwork={artwork}
              setSelectedIndex={setSelectedIndex}
              setStepIndex={setStepIndex}
              scanPhase={scanPhase}
            />
          </PhoneFrame>

          <div className="space-y-4 md:space-y-5">
            <div className="rounded-[1.7rem] bg-white p-5 shadow-sm md:rounded-[2rem] md:p-6">
              <div className="text-[10px] font-black uppercase tracking-[0.28em] text-stone-400 md:text-sm">Narrative logic</div>
              <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
                <div className="rounded-3xl bg-[#f6f0e7] p-5">
                  <div className="text-lg font-black tracking-[-0.04em]">Visitor magic</div>
                  <p className="mt-2 text-sm leading-6 text-stone-600">The visitor scans a real artwork and unlocks its deeper cultural world.</p>
                </div>
                <div className="rounded-3xl bg-[#f6f0e7] p-5">
                  <div className="text-lg font-black tracking-[-0.04em]">Investor logic</div>
                  <p className="mt-2 text-sm leading-6 text-stone-600">Each interaction creates CRM, usage data, sponsor proof and a repeatable city playbook.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.7rem] bg-black p-5 text-white shadow-sm md:rounded-[2rem] md:p-6">
              <div className="text-[10px] font-black uppercase tracking-[0.28em] text-white/35 md:text-sm">Positioning</div>
              <p className="mt-3 text-base leading-7 text-white/85 md:text-lg md:leading-8">
                Headphones existed before Beats. Museum apps exist today. Physical Edition makes the cultural companion desirable — across music, movies, sport and fashion.
              </p>
            </div>

            <div className="rounded-[1.7rem] bg-white p-5 shadow-sm md:rounded-[2rem] md:p-6">
              <div className="text-[10px] font-black uppercase tracking-[0.28em] text-stone-400 md:text-sm">Selected vertical</div>
              <div className="mt-4 flex items-center gap-4">
                <div className="h-20 w-20 overflow-hidden rounded-2xl bg-stone-200">
                  <Img src={artwork.image} alt={artwork.title} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: artwork.color }}>
                    {artwork.label}
                  </div>
                  <div className="mt-1 text-lg font-black tracking-[-0.04em]">{artwork.title}</div>
                  <div className="mt-1 text-sm text-stone-500" style={clampOneLineStyle()}>{artwork.subtitle}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
                className="rounded-full bg-white px-5 py-3 text-sm font-black text-stone-700 shadow-sm transition hover:bg-stone-100"
              >
                ← Previous
              </button>
              <button
                onClick={() => setStepIndex((index) => Math.min(steps.length - 1, index + 1))}
                className="rounded-full bg-black px-5 py-3 text-sm font-black text-white shadow-sm transition hover:opacity-90"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
