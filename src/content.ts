// Every piece of text on the site lives here, so edits never touch components.

export const profile = {
  name: 'Yuvraj Singh',
  handle: 'yuvixmahar',
  roles: ['software engineer', 'embedded systems'],
  location: 'Winnipeg, MB',
  status: 'seeking Summer 2027 co-op',
  resume: 'Yuvraj_Singh_Resume.pdf',
  education: {
    degree: 'B.Sc. Computer Engineering (Co-op)',
    school: 'University of Manitoba',
    end: 'expected Apr 2028',
  },
  bio:
    'Computer engineering student at the University of Manitoba, focused on software engineering: ' +
    "backends, APIs, and the tools around them. On the side I enjoy embedded work, like ESP32 firmware for the " +
    'university robotics team and small sensor projects.',
  links: {
    github: 'https://github.com/yuvixmahar',
    linkedin: 'https://www.linkedin.com/in/yuvixmahar',
    email: 'singhy5@myumanitoba.ca',
  },
} as const

export type Experience = {
  role: string
  company: string
  dates: string
  place: string
  bullets: string[]
  tags: string[]
}

export const experience: Experience[] = [
  {
    role: 'Controls Engineer Intern',
    company: 'Winnipeg School Division',
    dates: 'Jun 2026 – Aug 2026',
    place: 'Winnipeg, MB',
    bullets: [
      'Restored full 4-stage cooling on a rooftop unit that was capped at 1–2 stages, by rewriting a faulty GCL+ staging threshold and coordinating contractor commissioning.',
      'Diagnosed control issues across 10 AHUs/RTUs and 4 HRVs/ERVs in 5 school buildings using live BACnet tracking in Delta Controls enteliWEB.',
      'Cataloged 8 sensor and logic defects in a formal issues report, driving code fixes and enteliWEB graphic redesigns.',
    ],
    tags: ['GCL+', 'BACnet', 'Delta Controls enteliWEB', 'HVAC controls'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Quark Power Inc.',
    dates: 'Sep 2025 – May 2026',
    place: 'Winnipeg, MB',
    bullets: [
      'Shipped a full-stack license management platform as the sole engineer, with 60+ REST endpoints for provisioning, authentication, machine registration, and telemetry.',
      'Modeled 8 relational tables in MySQL with SQLAlchemy, versioning every schema change through Alembic migrations.',
      'Owned the on-premise production deployment on Ubuntu Linux, configuring Nginx and systemd for long-running services.',
      'Built a secure installer download service on Cloudflare R2 using presigned URLs and streaming responses.',
      'Secured the API with JWT authentication and per-user/per-machine Redis rate limiting.',
    ],
    tags: ['React', 'TypeScript', 'FastAPI', 'MySQL', 'Redis', 'Nginx', 'Linux', 'Cloudflare R2'],
  },
]

// A screenshot or clip on a project page. Leave `src` out to show a
// placeholder frame; once the file is in public/projects/<slug>/, set `src`
// to its path relative to public/ (e.g. 'projects/bisonplan/search.png').
// For a video, `start` (seconds) skips an intro such as a sign-in or disclaimer.
// For kind 'youtube', `src` is the video id (the part after youtu.be/).
export type Media = {
  kind?: 'image' | 'video' | 'youtube'
  src?: string
  start?: number
  alt: string
  caption: string
}

// One box in a block diagram; `external` draws it dashed (a system I don't own).
export type FlowNode = { title: string; detail: string; external?: boolean }

export type ProjectDetail = {
  // Heading for `problem`; defaults to "the problem".
  problemTitle?: string
  problem: string[]
  features: string[]
  // Boxes left to right, with one label per arrow between them.
  flow?: { nodes: FlowNode[]; edges: string[]; footnote?: string }
  media: Media[]
  stack: { name: string; why: string }[]
  role: string
  challenges: { title: string; body: string }[]
  results: string[]
  next?: string[]
}

export type Project = {
  name: string
  // URL piece for the project page: #/projects/<slug>
  slug: string
  tagline: string
  dates: string
  kind: 'embedded' | 'software'
  stats?: string[]
  bullets: string[]
  tags: string[]
  links: { label: string; href: string }[]
  // Present = the card links to a full project page.
  detail?: ProjectDetail
}

export const projects: Project[] = [
  {
    name: 'PocketSynth',
    slug: 'pocketsynth',
    tagline: 'A handheld 4-voice synthesizer on an STM32F407, with an ultrasonic theremin mode.',
    dates: 'Nov 2026 – Dec 2026',
    kind: 'embedded',
    stats: ['4 voices · 48 kHz', '7.8% CPU at full load', '3.6× faster at -O2'],
    bullets: [
      "Streams audio to the board's CS43L22 DAC over I2S with circular DMA, rendering 128 frames each time half the buffer finishes playing.",
      'Four wavetable voices with per-voice ADSR, pitch bend, vibrato, and a feedback echo kept in CCM RAM.',
      'Theremin mode times an HC-SR04 echo entirely in hardware timers, turning hand distance into pitch with glide.',
    ],
    tags: ['STM32F407', 'C', 'STM32 HAL', 'I2S', 'DMA', 'Timers', 'I2C'],
    links: [
      { label: 'demo video', href: 'https://youtu.be/MGYM2oBC88Y' },
      { label: 'github', href: 'https://github.com/yuvixmahar/PocketSynth' },
    ],
    detail: {
      problemTitle: 'the goal',
      problem: [
        "Build a playable instrument on a bare microcontroller: an STM32F407 Discovery board (Cortex-M4F, 168 MHz), written in C on STM32 HAL, with sound coming out of the board's own CS43L22 DAC and headphone jack.",
        'Audio has a hard deadline. A fresh block of 128 samples has to be ready every 2.67 ms or you hear a click, while the same chip also reads buttons, knobs, a joystick, and an ultrasonic sensor, and drives an LCD and LEDs.',
      ],
      features: [
        '4 wavetable voices (sine, square, saw, triangle), each with its own ADSR envelope, plus a 341 ms feedback echo.',
        '4 note buttons, debounced in software; any combination plays at once.',
        'Joystick: X bends pitch ±2 semitones, Y adds 5.5 Hz vibrato, and pressing it shifts the octave.',
        'Rotary encoder picks the waveform; 3 pots set attack (2 ms–2 s), release (10 ms–3 s), and echo amount.',
        'Theremin mode: hand distance of 5–50 cm over an HC-SR04 sets the pitch across 2 octaves, with glide.',
        'LCD1602 shows the mode, waveform, octave, and knob values, or the hand distance and note name.',
        '8 WS2812 RGB LEDs: a level meter while playing, and a blue-to-red distance bar in theremin mode.',
      ],
      flow: {
        nodes: [
          { title: 'inputs', detail: 'buttons, joystick, pots, encoder, HC-SR04' },
          { title: 'control tick', detail: 'TIM6 · 1 kHz · priority 5' },
          { title: 'synth render', detail: 'I2S DMA interrupt · priority 0 · wavetables, ADSR, echo' },
          { title: 'CS43L22 DAC', detail: 'onboard codec → headphones' },
        ],
        edges: ['ADC DMA · timers · GPIO', 'pitch + gate', 'I2S3 · 2 × 128-frame DMA buffer'],
        footnote:
          'The LCD and LEDs are drawn from the main loop at 10 Hz and 50 Hz, from a status snapshot the tick leaves behind, so nothing slow ever runs in an interrupt.',
      },
      media: [
        {
          kind: 'youtube',
          src: 'MGYM2oBC88Y',
          alt: 'PocketSynth demo video',
          caption: 'demo · keyboard, knobs, and theremin mode (1:23)',
        },
        {
          src: 'projects/pocketsynth/setup.jpg',
          alt: 'The PocketSynth build: an STM32F407 Discovery board wired to two breadboards with four buttons, three pots, a rotary encoder, an HC-SR04 sensor, a joystick, an 8-LED ring, and an LCD reading KEYS SINE',
          caption: 'the build · STM32F407 Discovery + two breadboards',
        },
      ],
      stack: [
        {
          name: 'C · STM32 HAL · CubeMX',
          why: 'firmware for the STM32F407; CubeMX generates peripheral setup, hand-written code does the rest',
        },
        {
          name: 'I2S + circular DMA',
          why: 'streams audio to the onboard CS43L22 DAC from a 2 × 128-frame double buffer at 47,991 Hz',
        },
        {
          name: 'NVIC priorities',
          why: 'audio render at 0, control tick at 5, LED DMA at 7; slow drawing stays in the main loop',
        },
        {
          name: 'Timers',
          why: 'TIM6 1 kHz tick, TIM3 encoder mode, TIM9/TIM2 ultrasonic trigger and echo capture, TIM1 PWM for WS2812 LEDs',
        },
        { name: 'ADC + DMA', why: 'joystick and 3 pots scanned continuously; the tick just reads the buffer' },
        { name: 'I2C', why: 'codec setup on I2C1, and the LCD1602 through a PCF8574 backpack on I2C3' },
        { name: 'DWT cycle counter', why: 'on-chip profiling of CPU load and latency, watched live over SWD' },
      ],
      role: 'Solo project: hardware, wiring, and firmware, built in six phases from the first 440 Hz test tone to profiling.',
      challenges: [
        {
          title: 'Never missing an audio deadline',
          body:
            'Each job runs at the lowest priority it can afford, and nothing slow runs in an interrupt. The audio render has top priority and fills one half of the buffer while the other half plays. ' +
            "The 1 kHz control tick only writes each voice's pitch and gate, and the LCD and LEDs are drawn from the main loop.",
        },
        {
          title: 'Driving WS2812 LEDs without the CPU',
          body:
            'WS2812s read each bit from a pulse width: 0.4 µs high for a 0 and 0.8 µs for a 1, in a 1.25 µs slot. ' +
            'TIM1 runs a 1.25 µs PWM and DMA loads a new compare value for each of the 192 bits, so a whole frame goes out with no CPU involvement.',
        },
        {
          title: 'Measuring honestly',
          body:
            "The control tick's worst case first read 50% CPU, because the audio interrupt was preempting it mid-tick. " +
            'Subtracting the audio time that elapsed during the tick gave the real figure: 1.9%.',
        },
        {
          title: 'Debugging the hardware live',
          body:
            'Buttons that worked on only one side of the breadboard were shorting across its centre gap, and an LCD that never answered had its clock wire one row off, on PC8 instead of PA8. ' +
            'Both were found by reading GPIO and I2C registers live over SWD.',
        },
      ],
      results: [
        'Audio render uses 4.9% CPU idle and 7.8% with all 4 voices playing (worst seen 8.3%), measured with the DWT cycle counter at 168 MHz.',
        'The 1 kHz control tick averages 1.6% CPU, 1.9% worst case (19 µs).',
        'Note-on to first rendered sample takes 1.1 ms on average; key press to DAC is about 3.8 ms in software, about 9 ms including the 5 ms debounce.',
        'Switching from -O0 to -O2 made the render 3.6× faster and cut code size from 48.6 KB to 34.5 KB.',
      ],
    },
  },
  {
    name: 'BISONplan',
    slug: 'bisonplan',
    tagline: 'A course planner for UManitoba students, built on live registration data.',
    dates: 'May 2026 – Present',
    kind: 'software',
    stats: ['500+ users', '2k+ page views', '50k+ requests in month one'],
    bullets: [
      "Proxies the university's Aurora (Banner SSB) registration system live instead of mirroring stale data.",
      'Stays usable during upstream outages by serving age-stamped cached results behind freshness banners.',
      'Guards schedule correctness with interval-overlap and date-range conflict detection, backed by 170+ tests in a 6-job CI pipeline.',
    ],
    tags: ['Python', 'FastAPI', 'React', 'Docker', 'Railway', 'GitHub Actions'],
    links: [
      { label: 'live site', href: 'https://bisonplan.vercel.app' },
      { label: 'github', href: 'https://github.com/yuvixmahar/BISONPlan' },
    ],
    detail: {
      problem: [
        "Planning a term at the University of Manitoba means working in Aurora, the university's registration system. " +
          'It is slow to search, awkward for comparing sections, and has no way to sketch a weekly schedule before you register.',
        'Tools that copy the course catalogue once go stale, so their seat counts and waitlists are wrong exactly when students need them: during registration.',
      ],
      features: [
        'Searches live Aurora data: terms, subjects, sections, seats, and waitlists.',
        'Filters by credits, course level, campus, delivery mode, schedule type, day, time, and instructor.',
        'Shows open / waitlist / full seat badges, plus a quick-view drawer with times, rooms, instructors, and notes.',
        "Loads prerequisites on demand in Aurora's own wording, so nothing gets paraphrased wrong.",
        'Adds any section to a Fall, Winter, or Summer planner and lays it out on a weekly grid.',
        'Blocks a section that clashes with one already in the planner, before it is added.',
        "Saves the planner in the browser and exports a term's schedule as a text file.",
      ],
      flow: {
        nodes: [
          { title: 'React frontend', detail: 'search, filters, weekly planner · Vercel' },
          { title: 'FastAPI backend', detail: 'Docker on Railway · per-IP rate limit' },
          { title: 'shared cache', detail: 'one entry per course + term · 5, 10, or 60 min' },
          { title: 'Aurora (Banner SSB)', detail: "UManitoba's registration system", external: true },
        ],
        edges: ['REST / JSON', 'check first', 'only on a miss'],
        footnote:
          'If Aurora errors or times out, the API returns the last cached copy marked stale with its timestamp, and the UI shows a freshness banner.',
      },
      media: [
        {
          kind: 'video',
          src: 'projects/bisonplan/demo.mp4',
          start: 3, // skip BISONplan's disclaimer modal
          alt: 'Demo of searching for a course and adding it to the weekly planner',
          caption: 'demo · search → planner',
        },
        {
          src: 'projects/bisonplan/search.png',
          alt: 'Course search for Winter 2027 COMP courses, filtered by level, credits, campus, day, and time, showing a section with a limited-seats badge',
          caption: 'course search · filters + live seat counts',
        },
        {
          src: 'projects/bisonplan/planner.png',
          alt: 'Weekly planner showing COMP 2400, COMP 2140, and MATH 1240 laid out on a Monday to Sunday grid',
          caption: 'weekly planner · week-by-week calendar grid',
        },
      ],
      stack: [
        { name: 'Python · FastAPI', why: 'async API that proxies Aurora, with httpx for the upstream calls' },
        { name: 'React · Vite · Tailwind', why: 'the search UI and the weekly planner' },
        { name: 'TTL cache', why: 'shared per course and term, so repeat searches never reach Aurora' },
        { name: 'slowapi', why: 'per-IP rate limiting, so one client cannot turn into load on the university' },
        { name: 'Docker · Railway · Vercel', why: 'backend container on Railway, frontend on Vercel' },
        { name: 'pytest · Vitest · Playwright', why: 'unit tests on both sides plus end-to-end browser tests' },
        {
          name: 'GitHub Actions',
          why: '6 CI jobs on every push: lint, tests, build, e2e, npm audit, Docker image build',
        },
      ],
      role: 'Solo project. I designed it, built the backend and frontend, set up CI and deployment, and run it in production.',
      challenges: [
        {
          title: 'Being a good guest on university servers',
          body:
            'BISONplan never polls or scrapes Aurora on a timer. It fetches only when a student searches, and caches each course and term for everyone, ' +
            'so 50 students opening COMP 1010 in the same window cause one Aurora request. The cache window drops to 5 minutes during add/drop, ' +
            'stretches to 60 once schedules are locked, and lengthens overnight. Every request carries a User-Agent that names the project and gives a contact address.',
        },
        {
          title: 'Staying up when Aurora is down',
          body:
            'When Aurora times out or errors, the API answers with the last cached copy, marked stale with the time it was fetched. ' +
            'The UI shows a freshness banner instead of an error page, so students can keep planning.',
        },
        {
          title: 'Getting conflicts right',
          body:
            'A section can meet several times a week, and summer courses run in different date ranges. ' +
            'The planner flags overlapping meeting times on the same day only when the two date ranges also overlap, ' +
            'so two half-term summer courses in the same time slot are allowed.',
        },
      ],
      results: [
        '500+ users and 2,000+ page views since launch.',
        '50k+ API requests in the first month.',
        '170+ automated tests across backend, frontend, and end-to-end, run by 6 CI jobs on every push.',
      ],
    },
  },
  {
    name: 'JobRadar',
    slug: 'jobradar',
    tagline: 'Watches company career sites and notifies you when a matching job is posted.',
    dates: 'Jul 2026 – Present',
    kind: 'software',
    stats: ['10 job sources', '230 tests', '95% coverage'],
    bullets: [
      "One adapter per platform, not per company: Workday, Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee, Breezy, and Workable, plus Amazon's and AMD's own career sites. All are plugins behind JobSource/Notifier interfaces.",
      'Fetches every source concurrently with asyncio under a semaphore cap, so one failing source never sinks a run.',
      'Deduplicates postings with a SQLite primary key and one batched INSERT OR IGNORE per poll; strict mypy and fully mocked HTTP in tests.',
    ],
    tags: ['Python', 'asyncio', 'httpx', 'SQLite', 'Typer', 'Pydantic'],
    links: [{ label: 'github', href: 'https://github.com/yuvixmahar/job-radar' }],
  },
]

// Career signal markers, evenly spaced left to right. `next` sits in the
// dimmed future zone at the right edge of the scope. Clicking a marker
// scrolls to `target`.
export type Milestone = { when: string; label: string; target?: string; next?: boolean }

export const milestones: Milestone[] = [
  { when: '2022', label: 'started computer engineering @ UManitoba', target: 'about' },
  { when: '2024', label: 'joined UManitoba Robotics', target: 'about' },
  { when: '2025', label: 'swe intern @ Quark Power', target: 'experience' },
  { when: '2026', label: 'launched BISONplan', target: 'projects' },
  { when: '2026', label: 'controls intern @ Winnipeg School Division', target: 'experience' },
  { when: '2026', label: 'started JobRadar', target: 'projects' },
  { when: '2026', label: 'built PocketSynth', target: 'projects' },
  { when: 'next', label: 'summer 2027 co-op · seeking', target: 'contact', next: true },
]

// skills.pinout: a DIP-16 chip. Left pins run 1–8 top to bottom, right pins
// 16–9 top to bottom (standard DIP numbering). `dev` = still learning.
export type Pin = { name: string; detail: string; dev?: boolean }

export const chip = {
  part: 'YS-CE28',
  left: [
    { name: 'C', detail: 'firmware · esp32 · stm32 hal' },
    { name: 'C++', detail: 'ros2 nodes · bno055 imu over i2c' },
    { name: 'Python', detail: 'fastapi · asyncio · micropython' },
    { name: 'TypeScript', detail: 'react frontends · quark power' },
    { name: 'FastAPI', detail: 'rest apis · jwt · background tasks' },
    { name: 'React', detail: 'BISONplan · vite · tailwind' },
    { name: 'SQL', detail: 'mysql · postgres · sqlite · alembic' },
    { name: 'Linux', detail: 'ubuntu · nginx · systemd' },
  ] satisfies Pin[],
  right: [
    { name: 'MCU', detail: 'esp32 · stm32 · rp2350' },
    { name: 'CAN', detail: 'esp32 gripper controller over can bus' },
    { name: 'I2C', detail: 'lcds · imus · sensors · also uart and spi' },
    { name: 'I2S', detail: 'cs43l22 audio codec · PocketSynth' },
    { name: 'DMA', detail: 'circular audio buffers · adc scan · ws2812 timing' },
    { name: 'ROS2', detail: 'c++ publisher nodes · sensor_msgs/Imu' },
    { name: 'Docker', detail: 'alpine containers · railway deploys' },
    { name: 'Git', detail: 'github actions ci · code review' },
  ] satisfies Pin[],
}
