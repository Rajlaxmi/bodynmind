// Curated dataset of all 15 Mind + Body modalities (12 from whiteboard + Badminton, Pickleball, Swimming)
window.EXERCISES_DATA = [
  {
    id: "meditation",
    name: "Meditation",
    subtitle: "Breathwork, Mindfulness & Stillness",
    pillar: "restore",
    pillarLabel: "Restore & Ground",
    source: "Whiteboard",
    intensity: "Restorative",
    intensityLevel: 1,
    duration: "5–20 min",
    frequency: "Daily",
    accent: "#5B7B6F",
    icon: "🧘",
    moods: ["calm", "focus", "recover"],
    summary:
      "Intentional attention training—using breath, body scans, or open awareness—to down-regulate the nervous system and train mental clarity.",
    whatItIs:
      "Meditation isn't about 'stopping thoughts'—it's resistance training for attention. Each time your mind wanders and you gently bring it back to an anchor (like the breath or physical sensations), you strengthen prefrontal neural circuits that govern emotional regulation, focus, and recovery.",
    bodyBenefits: [
      {
        title: "Parasympathetic Shift & Lower Cortisol",
        detail: "Slows heart rate, reduces blood pressure, and shifts the body out of chronic fight-or-flight into rest-and-repair mode."
      },
      {
        title: "Improved Heart Rate Variability (HRV)",
        detail: "Strengthens vagus nerve tone, accelerating physical recovery between hard strength or cardio workouts."
      },
      {
        title: "Reduced Systemic Inflammation & Muscle Tension",
        detail: "Releases unconscious jaw, neck, and shoulder bracing while improving deep sleep architecture."
      }
    ],
    mindBenefits: [
      {
        title: "Quiets the Default Mode Network (DMN)",
        detail: "Reduces repetitive overthinking, rumination, and anticipatory anxiety."
      },
      {
        title: "Prefrontal Cortex Thickening & Amygdala Calm",
        detail: "Creates a pause between stimulus and reaction so daily stress feels manageable rather than overwhelming."
      },
      {
        title: "Sustained Attention & Meta-Awareness",
        detail: "Sharpens deep-work concentration and helps you notice fatigue or mood shifts early."
      }
    ],
    stats: { strength: 10, cardio: 10, mobility: 20, agility: 15, calm: 100 },
    gettingStarted: "Start with 5–10 minutes right after waking up or post-workout. Inhale softly for 4 seconds, exhale for 6 seconds—longer exhales directly stimulate calming vagal pathways.",
    videos: [
      {
        id: "j7d5Plai03g",
        title: "10-Minute Daily Meditation",
        channel: "Goodful",
        tag: "Guided Practice"
      },
      {
        id: "QHkXvPq2pQE",
        title: "Reset: Decompress Your Body and Mind",
        channel: "Headspace",
        tag: "Stress Reset"
      }
    ]
  },
  {
    id: "suryanamaskar",
    name: "Surya Namaskar",
    subtitle: "Sun Salutations — Breath-Synced Flow",
    pillar: "restore",
    pillarLabel: "Restore & Ground",
    source: "Whiteboard",
    intensity: "Low–Moderate",
    intensityLevel: 2,
    duration: "10–25 min",
    frequency: "3–7x / week",
    accent: "#D97736",
    icon: "☀️",
    moods: ["energize", "calm", "mobility"],
    summary:
      "A rhythmic 12-posture sequence linking every inhale with spinal extension and every exhale with flexion—waking up every major joint and muscle chain.",
    whatItIs:
      "Traditionally practiced in the morning, Surya Namaskar weaves planks, cobras/upward dogs, downward dogs, and lunges into one continuous moving meditation. Performed slowly, it is grounding mobility; performed briskly for 12+ rounds, it becomes a potent cardiovascular and muscular endurance flow.",
    bodyBenefits: [
      {
        title: "Full Spinal & Posterior Chain Awakening",
        detail: "Alternates flexion and extension through the entire spine while lengthening tight calves, hamstrings, and hip flexors."
      },
      {
        title: "Bodyweight Upper-Body & Core Endurance",
        detail: "Repeated plank-to-chaturanga transitions build shoulder girdle, triceps, and anterior core stamina."
      },
      {
        title: "Circadian & Metabolic Priming",
        detail: "Boosts morning circulation, synovial joint lubrication, and digestive motility."
      }
    ],
    mindBenefits: [
      {
        title: "Breath-Movement Entrainment",
        detail: "Synchronizing one breath per posture anchors a scattered morning mind into effortless rhythm."
      },
      {
        title: "Clean Morning Energy Without Jitters",
        detail: "Gently elevates alertness, dopamine, and mood to set an intentional tone for the day."
      },
      {
        title: "Ritual & Consistency",
        detail: "Because the 12 steps never change, decision fatigue disappears—you simply step on the mat and flow."
      }
    ],
    stats: { strength: 45, cardio: 45, mobility: 85, agility: 35, calm: 90 },
    gettingStarted: "Begin with 4–6 slow rounds focusing on nasal breathing: inhale as your chest opens upward, exhale as you fold or press back.",
    videos: [
      {
        id: "8AakYeM23sI",
        title: "10-Min Sun Salutation Practice",
        channel: "Yoga With Adriene",
        tag: "Follow Along"
      },
      {
        id: "yunARv9Kn54",
        title: "How To Correct Sun Salutation Technique",
        channel: "Yoga & You",
        tag: "Form Breakdown"
      }
    ]
  },
  {
    id: "yoga",
    name: "Yoga",
    subtitle: "Asana, Balance & Mindful Alignment",
    pillar: "restore",
    pillarLabel: "Restore & Ground",
    source: "Whiteboard",
    intensity: "Low–Moderate",
    intensityLevel: 2,
    duration: "20–60 min",
    frequency: "2–5x / week",
    accent: "#6C7A52",
    icon: "🪷",
    moods: ["calm", "mobility", "recover"],
    summary:
      "Holistic union of isometric postures, controlled breathing, and somatic awareness that builds supple strength, balance, and deep nervous-system calm.",
    whatItIs:
      "From dynamic Vinyasa and strength-heavy Hatha to slow, fascia-releasing Yin, yoga places your body into shapes under calm breath control. Holding lunges, warriors, balances, and twists strengthens neglected stabilizer muscles while teaching your nervous system to stay relaxed under mild physical discomfort.",
    bodyBenefits: [
      {
        title: "Isometric Strength & Single-Leg Balance",
        detail: "Holding postures strengthens ankles, hips, core, and scapular stabilizers without joint impact."
      },
      {
        title: "Fascial Hydration & Postural Decompression",
        detail: "Counteracts rounded 'desk posture' by opening chest, thoracic spine, and deep hip rotators."
      },
      {
        title: "Respiratory Efficiency",
        detail: "Diaphragmatic nasal breathing expands ribcage mobility and CO2 tolerance."
      }
    ],
    mindBenefits: [
      {
        title: "Boosts Brain GABA Levels",
        detail: "Clinical neuroimaging shows yoga increases gamma-aminobutyric acid (GABA), the brain's primary calming neurotransmitter."
      },
      {
        title: "Interoceptive Intelligence",
        detail: "Trains you to read subtle internal signals—distinguishing productive effort from pain or burnout."
      },
      {
        title: "Composure Under Tension",
        detail: "Breathing steadily in challenging poses translates directly into emotional steadiness in stressful conversations."
      }
    ],
    stats: { strength: 50, cardio: 35, mobility: 92, agility: 40, calm: 95 },
    gettingStarted: "Try Vinyasa or Hatha when you want gentle heat and strength, and Yin or Restorative yoga in the evening to unwind before sleep.",
    videos: [
      {
        id: "v7AYKMP6rOE",
        title: "Yoga For Complete Beginners — 20 Min Home Practice",
        channel: "Yoga With Adriene",
        tag: "Beginner Flow"
      },
      {
        id: "Y2RcO6TKO4s",
        title: "Total Body Morning Yoga Practice (15 Min)",
        channel: "Boho Beautiful Yoga",
        tag: "Morning Flow"
      }
    ]
  },
  {
    id: "stretching",
    name: "Stretching",
    subtitle: "Muscle Lengthening & Tension Release",
    pillar: "restore",
    pillarLabel: "Restore & Ground",
    source: "Whiteboard",
    intensity: "Restorative",
    intensityLevel: 1,
    duration: "10–20 min",
    frequency: "4–7x / week",
    accent: "#7A8B99",
    icon: "🌿",
    moods: ["recover", "calm", "mobility"],
    summary:
      "Targeted static and PNF lengthening that teaches tight muscles and protective stretch reflexes to let go, restoring resting range of motion.",
    whatItIs:
      "When muscles stay shortened from sitting or heavy lifting, your nervous system sets a protective 'brake' (the myotatic stretch reflex) early in the range. Gentle static holds (30–60s) and contract-relax stretching recalibrate sensory receptors (muscle spindles and Golgi tendon organs) so your body permits greater length with less stiffness.",
    bodyBenefits: [
      {
        title: "Increases Resting Range of Motion",
        detail: "Lengthens chronically tight hamstrings, calves, hip flexors, pecs, and lats."
      },
      {
        title: "Eases Joint Asymmetries & Stiffness",
        detail: "Reduces compensatory pulling on the lower back, knees, and neck after long workdays or intense sports."
      },
      {
        title: "Local Blood Flow & Down-Regulation",
        detail: "Flushes post-exercise tightness and reduces perceived delayed-onset muscle soreness."
      }
    ],
    mindBenefits: [
      {
        title: "Somatic Stress Release",
        detail: "Psychological stress is stored physically as muscle guarding; releasing physical tension sends safety signals back up to the brain."
      },
      {
        title: "Evening Wind-Down Bridge",
        detail: "10 minutes of dim-light stretching before bed transitions an overstimulated mind toward restorative sleep."
      },
      {
        title: "Patience & Non-Forcing Mindset",
        detail: "Flexibility cannot be forced—it rewards gentle consistency and letting go."
      }
    ],
    stats: { strength: 15, cardio: 10, mobility: 90, agility: 25, calm: 88 },
    gettingStarted: "Use dynamic stretches before workouts and save longer 30–60 second static stretches for post-workout or evenings at a comfortable 6/10 stretch sensation.",
    videos: [
      {
        id: "L_xrDAtykMI",
        title: "15 Minute Beginner Stretch Flexibility Routine",
        channel: "Tom Merrick",
        tag: "Follow Along"
      },
      {
        id: "itJE4neqDJw",
        title: "12 Min Daily Full Body Stretch for Tight Muscles",
        channel: "MadFit",
        tag: "Daily Habit"
      }
    ]
  },
  {
    id: "mobility",
    name: "Mobility & Stability",
    subtitle: "Active Joint Control & Bulletproof Resilience",
    pillar: "foundation",
    pillarLabel: "Strength & Structure",
    source: "Whiteboard",
    intensity: "Low–Moderate",
    intensityLevel: 2,
    duration: "10–25 min",
    frequency: "3–6x / week",
    accent: "#2E7D7B",
    icon: "🧭",
    moods: ["mobility", "recover", "focus"],
    summary:
      "Whereas stretching is passive flexibility, mobility + stability is strength and motor control at your end ranges—keeping shoulders, hips, spine, and knees pain-free.",
    whatItIs:
      "Flexibility is how far someone else can move your joint; mobility is how far YOU can actively control that joint under load, and stability is resisting unwanted motion. Controlled articular rotations (CARs), Cossack squats, scapular glides, and single-leg stability drills armor your joints for lifting, racquet sports, and aging well.",
    bodyBenefits: [
      {
        title: "End-Range Joint Armor & Injury Prevention",
        detail: "Strengthens rotator cuffs, deep hip rotators, ankles, and spinal stabilizers where injuries usually happen."
      },
      {
        title: "Articular Cartilage Nutrition",
        detail: "Joints have no direct blood supply—moving them through full controlled circles pumps synovial fluid into cartilage."
      },
      {
        title: "Unlocks Cleaner Lifting & Athletic Mechanics",
        detail: "Better ankle, hip, and thoracic mobility immediately upgrades squats, overhead presses, swimming strokes, and court lunges."
      }
    ],
    mindBenefits: [
      {
        title: "High-Resolution Body Mapping (Proprioception)",
        detail: "Sharpens your brain's sensory-motor map of every joint, eliminating 'blind spots' in movement."
      },
      {
        title: "Physical Confidence & Freedom from Fear",
        detail: "Removes the background anxiety of 'tweaking my back or shoulder' when moving fast or lifting."
      },
      {
        title: "Mindful Precision",
        detail: "Isolating one joint without compensating elsewhere demands calm, laser-focused concentration."
      }
    ],
    stats: { strength: 55, cardio: 25, mobility: 100, agility: 60, calm: 75 },
    gettingStarted: "Spend 8–10 minutes as a daily 'desk reset' or pre-workout warm-up moving ankles, hips, thoracic spine, and shoulders slowly through their fullest pain-free circles.",
    videos: [
      {
        id: "Ru1hYrwCZJo",
        title: "The BEST Mobility Exercises For Each Joint!",
        channel: "Calisthenicmovement",
        tag: "Joint Guide"
      },
      {
        id: "ncZ1jczlv14",
        title: "10 Min Daily Mobility for Desk Workers",
        channel: "Julia Reppel",
        tag: "Daily Flow"
      }
    ]
  },
  {
    id: "strength",
    name: "Strength Training",
    subtitle: "Progressive Resistance & Structural Longevity",
    pillar: "foundation",
    pillarLabel: "Strength & Structure",
    source: "Whiteboard",
    intensity: "Moderate–High",
    intensityLevel: 4,
    duration: "35–60 min",
    frequency: "2–4x / week",
    accent: "#B84A39",
    icon: "🏋️",
    moods: ["strength", "energize", "focus"],
    summary:
      "Loading fundamental human movement patterns—squat, hinge, push, pull, carry—to build muscle, bone density, metabolic health, and self-efficacy.",
    whatItIs:
      "Using dumbbells, barbells, kettlebells, cables, or bodyweight resistance with progressive overload signals muscles, tendons, bones, and motor neurons to adapt and grow stronger. Skeletal muscle is your body's largest metabolic organ and primary armor against injury and aging.",
    bodyBenefits: [
      {
        title: "Lean Muscle Mass & Bone Mineral Density",
        detail: "Mechanical tension triggers osteoblast bone-building and preserves fast-twitch muscle fibers across decades."
      },
      {
        title: "Metabolic Engine & Insulin Sensitivity",
        detail: "Muscle acts as a massive 'glucose sink,' stabilizing blood sugar, resting metabolism, and hormone balance."
      },
      {
        title: "Tendon Stiffness & Postural Support",
        detail: "Strengthens connective tissues so everyday loads—and explosive sports like badminton or skiing—feel effortless."
      }
    ],
    mindBenefits: [
      {
        title: "Myokine Release ('Hope Molecules')",
        detail: "Contracting muscles secrete myokines (irisin, BDNF) that cross the blood-brain barrier and protect against depression and cognitive decline."
      },
      {
        title: "Grounded Confidence & Agency",
        detail: "Watching yourself lift today what felt impossible three months ago builds undeniable proof of personal growth."
      },
      {
        title: "Mental Grit & Single-Pointed Focus",
        detail: "Heavy sets demand total presence—worries vanish under the bar."
      }
    ],
    stats: { strength: 100, cardio: 40, mobility: 55, agility: 50, calm: 55 },
    gettingStarted: "2–3 full-body sessions per week covering 5 patterns (goblet squat, Romanian deadlift, push-up/press, row/pull-up, loaded carry) with 2 reps left 'in the tank' delivers 90% of the benefits.",
    videos: [
      {
        id: "eMjyvIQbn9M",
        title: "The Best Science-Based Minimalist Workout Plan",
        channel: "Jeff Nippard",
        tag: "Science & Plan"
      },
      {
        id: "XxuRSjER3Qk",
        title: "30 Minute Full Body Dumbbell Strength Workout",
        channel: "Juice & Toya",
        tag: "Follow Along"
      }
    ]
  },
  {
    id: "gymnastics_skill",
    name: "Skill Building & Gymnastics",
    subtitle: "Calisthenics, Handstands, Rings & Body Mastery",
    pillar: "foundation",
    pillarLabel: "Strength & Structure",
    source: "Whiteboard",
    intensity: "Moderate–High",
    intensityLevel: 4,
    duration: "25–50 min",
    frequency: "2–4x / week",
    accent: "#4A5899",
    icon: "🤸",
    moods: ["skill", "strength", "focus"],
    summary:
      "Mastering relative bodyweight control in space—crow pose, handstands, L-sits, pull-ups, and gymnastic rings—turning training into adult play and artistry.",
    whatItIs:
      "Unlike machine lifting where the path is fixed, gymnastics and calisthenics skill training require you to stabilize every joint simultaneously while balancing in unfamiliar orientations (like upside down on your hands or suspended on rings). Progress is measured in unlocked skills rather than just numbers.",
    bodyBenefits: [
      {
        title: "Elite Relative Strength & Straight-Arm Tendon Conditioning",
        detail: "Builds dense shoulder, wrist, scapular, and hollow-body core strength proportionate to your bodyweight."
      },
      {
        title: "3D Spatial Balance & Vestibular Calibration",
        detail: "Inversions and ring support holds train your inner ear, fingertips, and stabilizers to micro-correct in milliseconds."
      },
      {
        title: "Active Compression & Joint Integrity",
        detail: "Combines strength and flexibility simultaneously (e.g., pike compression in an L-sit or overhead line in a handstand)."
      }
    ],
    mindBenefits: [
      {
        title: "Neuroplasticity & Motor Learning",
        detail: "Learning complex physical skills wires dense new cerebellar and motor-cortex connections—keeping the brain young."
      },
      {
        title: "Growth Mindset & Humility",
        detail: "Falling out of a handstand 50 times teaches playful curiosity over perfectionism."
      },
      {
        title: "Deep Flow State",
        detail: "Skill practice hits the sweet spot between challenge and capability, absorbing 100% of your attention."
      }
    ],
    stats: { strength: 90, cardio: 40, mobility: 85, agility: 80, calm: 65 },
    gettingStarted: "Practice skills for 10–15 minutes while fresh (before tiring workouts): start with wrist warm-ups, crow pose, hollow-body holds, wall handstands, or inclined ring rows.",
    videos: [
      {
        id: "aXDxa79u0xQ",
        title: "How to Handstand — Absolute Beginners to Pro",
        channel: "STRIQfit",
        tag: "Skill Progression"
      },
      {
        id: "AdUfoCj3COQ",
        title: "Gymnastics Rings For Beginners Made Easy",
        channel: "FitnessFAQs",
        tag: "Rings & Strength"
      }
    ]
  },
  {
    id: "outdoor_zone2",
    name: "Outdoor Low-Intensity Cardio",
    subtitle: "Cycling, Rowing & Hiking — Aerobic Base (Zone 2)",
    pillar: "stamina",
    pillarLabel: "Heart & Power",
    source: "Whiteboard",
    intensity: "Low–Moderate (Zone 2)",
    intensityLevel: 2,
    duration: "35–90+ min",
    frequency: "2–4x / week",
    accent: "#2F6F4E",
    icon: "🚴",
    moods: ["endurance", "calm", "recover"],
    summary:
      "Steady, conversational-pace endurance outdoors—cycling, rowing, or trail hiking—that builds mitochondrial density, heart stroke volume, and mental spaciousness.",
    whatItIs:
      "Zone 2 cardio means moving continuously at a pace where you can still speak in full sentences (roughly 60–70% of max heart rate). Taking this outdoors on a bike, water/erg rower, or forest trail combines aerobic mitochondrial conditioning with natural sunlight, optic flow, and green/blue nature exposure.",
    bodyBenefits: [
      {
        title: "Mitochondrial Biogenesis & Fat Oxidation",
        detail: "Trains slow-twitch muscle fibers to build more, healthier mitochondria—improving all-day energy and metabolic flexibility."
      },
      {
        title: "Eccentric Cardiac Remodeling & Lower Resting HR",
        detail: "Increases how much blood your heart pumps per beat without spiking stress hormones or taxing joints."
      },
      {
        title: "Capillary Density & Faster Recovery",
        detail: "Builds microvascular highways that clear lactate and help you recover faster between HIIT or court rallies."
      }
    ],
    mindBenefits: [
      {
        title: "Forward Optic Flow Quiets Anxiety",
        detail: "Neuroscience research (e.g., Huberman/EMDR pathways) shows self-generated forward motion through scenery suppresses amygdala threat activity."
      },
      {
        title: "Diffuse Thinking & Creative Breakthroughs",
        detail: "Unhurried movement in nature unlocks problem-solving, perspective, and mental uncluttering."
      },
      {
        title: "Sunlight, Vitamin D & Circadian Anchoring",
        detail: "Outdoor daylight regulates serotonin by day and melatonin at night."
      }
    ],
    stats: { strength: 40, cardio: 88, mobility: 45, agility: 35, calm: 85 },
    gettingStarted: "Use the 'Talk Test': hike a hilly trail, ride a bike, or row smoothly for 40–60 minutes at an effort where you could comfortably hold a phone call without gasping.",
    videos: [
      {
        id: "1RqY5EYOM0k",
        title: "This Is What Zone 2 Training Looks Like",
        channel: "Peter Attia MD",
        tag: "Longevity Science"
      },
      {
        id: "4zWu1yuJ0_g",
        title: "Correct Rowing Technique — Improve Your Stroke",
        channel: "Concept2",
        tag: "Rowing Form"
      }
    ]
  },
  {
    id: "hiit",
    name: "High-Intensity Cardio (HIIT)",
    subtitle: "VO2 Max Intervals & Metabolic Conditioning",
    pillar: "stamina",
    pillarLabel: "Heart & Power",
    source: "Whiteboard",
    intensity: "High",
    intensityLevel: 5,
    duration: "15–25 min",
    frequency: "1–2x / week",
    accent: "#D64550",
    icon: "🔥",
    moods: ["energize", "endurance"],
    summary:
      "Short bursts of vigorous effort alternated with structured recovery to push peak oxygen uptake (VO2 max)—one of the strongest predictors of human lifespan.",
    whatItIs:
      "High-Intensity Interval Training alternates work bouts at 80–95% of your maximum heart rate (from 20-second sprints/circuits up to 4-minute Norwegian 4x4 intervals) with active recovery. In minimal time, it challenges the ceiling of your heart, lungs, and vascular elasticity.",
    bodyBenefits: [
      {
        title: "Raises Peak VO2 Max Ceiling",
        detail: "Expands your body's maximum capacity to transport and utilize oxygen—strongly linked to cardiovascular longevity."
      },
      {
        title: "Vascular Elasticity & Lactate Clearance",
        detail: "Keeps arteries supple and trains muscles to buffer and recycle lactate under intense demand."
      },
      {
        title: "Time-Efficient Metabolic Surge (EPOC)",
        detail: "Delivers powerful cardiorespiratory and insulin-sensitivity adaptations in just 15–20 minutes."
      }
    ],
    mindBenefits: [
      {
        title: "Potent BDNF ('Miracle-Gro for the Brain') Spike",
        detail: "Vigorous intervals trigger huge releases of Brain-Derived Neurotrophic Factor, boosting memory, learning speed, and mood."
      },
      {
        title: "Endorphin & Endocannabinoid Rush",
        detail: "Produces an immediate post-session wave of euphoria, mental clarity, and stress catharsis."
      },
      {
        title: "Distress Tolerance Calibration",
        detail: "Teaches your brain that a pounding heart and heavy breathing are safe, controllable states—reducing panic sensitivity."
      }
    ],
    stats: { strength: 55, cardio: 100, mobility: 40, agility: 70, calm: 40 },
    gettingStarted: "Keep true HIIT to 1–2 sessions per week so you recover well. Warm up thoroughly for 5 minutes, then alternate hard intervals (e.g., 40s work / 20s rest, or 3 min hard / 3 min easy on a bike).",
    videos: [
      {
        id: "M0uO8X3_tEA",
        title: "20 Minute Full Body Cardio HIIT Workout [No Repeat]",
        channel: "Juice & Toya",
        tag: "Follow Along"
      },
      {
        id: "J4wm6qiv5pI",
        title: "20 Min HIIT Full Body Workout (No Equipment)",
        channel: "MadFit",
        tag: "Home Cardio"
      }
    ]
  },
  {
    id: "athletic_explosive",
    name: "Athletic Drills & Explosive Power",
    subtitle: "Plyometrics, Speed, Deceleration & Agility",
    pillar: "stamina",
    pillarLabel: "Heart & Power",
    source: "Whiteboard",
    intensity: "High (Neural)",
    intensityLevel: 4,
    duration: "15–30 min",
    frequency: "1–3x / week",
    accent: "#E08E26",
    icon: "⚡",
    moods: ["energize", "skill", "strength"],
    summary:
      "Fast-twitch plyometrics, footwork ladders, sprints, and landing mechanics that keep tendons springy, reflexes razor-sharp, and movement youthful.",
    whatItIs:
      "Strength is how much force you can produce; power is how FAST you can express that force. Plyometrics (pogo hops, box/broad jumps, skater bounds) and agility drills train the stretch-shortening cycle of your Achilles and patellar tendons alongside rapid braking and cutting mechanics.",
    bodyBenefits: [
      {
        title: "Preserves Type II Fast-Twitch Muscle Fibers",
        detail: "Fast-twitch power declines fastest with age unless trained—explosive drills keep you quick, reactive, and fall-proof."
      },
      {
        title: "Elastic Tendon Spring & Ground Reaction Force",
        detail: "Trains tendons to store and release free elastic energy like kangaroos, making running and court sports feel lighter."
      },
      {
        title: "Safe Deceleration & Eccentric Braking",
        detail: "Learning to stick landings softly protects ACLs, ankles, and hips during sudden stops and direction changes."
      }
    ],
    mindBenefits: [
      {
        title: "Central Nervous System (CNS) Speed & Alertness",
        detail: "Fires high-threshold motor units rapidly, sharpening reaction time and neuromuscular crispness."
      },
      {
        title: "Youthful Vitality & Athleticism",
        detail: "Sprinting, bounding, and cutting reconnects you with the kinetic joy of feeling fast and capable."
      },
      {
        title: "Split-Second Decision Making",
        detail: "Reactive footwork drills train visual processing speed and cognitive agility."
      }
    ],
    stats: { strength: 75, cardio: 70, mobility: 60, agility: 100, calm: 45 },
    gettingStarted: "Less is more! Do 10 minutes after warming up while completely fresh: low-impact pogo hops, snap-downs, lateral skaters, and 4–5 crisp broad jumps with full rest between sets.",
    videos: [
      {
        id: "hpVVHxmB61c",
        title: "How to Start Plyometric Training — 6 Drills for Beginners",
        channel: "The Movement System",
        tag: "Plyo Progression"
      },
      {
        id: "xx171k3c878",
        title: "Speed, Agility & Footwork Training Drills",
        channel: "spell football",
        tag: "Footwork & Speed"
      }
    ]
  },
  {
    id: "combat_sports",
    name: "Combat Sports",
    subtitle: "Boxing, Muay Thai, Kickboxing & Jiu-Jitsu",
    pillar: "play",
    pillarLabel: "Play, Rhythm & Sport",
    source: "Whiteboard",
    intensity: "Moderate–High",
    intensityLevel: 5,
    duration: "30–60 min",
    frequency: "1–3x / week",
    accent: "#9E2A2B",
    icon: "🥊",
    moods: ["energize", "skill", "social", "focus"],
    summary:
      "Physical chess in motion—blending rotational core power, relentless footwork conditioning, tactical composure, and unmatched stress catharsis.",
    whatItIs:
      "Whether shadowboxing, hitting pads/heavy bags in Boxing or Muay Thai, or grappling in Brazilian Jiu-Jitsu, combat sports integrate every energy system at once. Every punch or hip escape originates from the ground through rotational kinetic chains while demanding calm tactical awareness.",
    bodyBenefits: [
      {
        title: "Rotational Core Power & Shoulder Stamina",
        detail: "Transfers force from feet through hips and obliques into crisp strikes or grappling leverage."
      },
      {
        title: "Multi-Planar Footwork & Conditioning",
        detail: "3-minute rounds build extraordinary anaerobic + aerobic stamina alongside light, balanced footwork."
      },
      {
        title: "Hand-Eye Coordination & Reflexive Defense",
        detail: "Trains peripheral vision, head movement, balance, and full-body proprioception."
      }
    ],
    mindBenefits: [
      {
        title: "Ultimate Healthy Catharsis",
        detail: "Channeling pent-up frustration into crisp combinations on pads or a bag leaves the mind remarkably calm afterward."
      },
      {
        title: "Composure Under Pressure ('Calm in the Storm')",
        detail: "Teaches you to breathe slowly, relax your shoulders, and problem-solve strategically when adrenaline rises."
      },
      {
        title: "Total Presence",
        detail: "You cannot check emails in your head while learning a 4-punch slip-counter combo or defending a sweep."
      }
    ],
    stats: { strength: 75, cardio: 92, mobility: 68, agility: 95, calm: 60 },
    gettingStarted: "No sparring required to reap the rewards! Start with shadowboxing footwork, jump rope, heavy bag rounds, or beginner pad/grappling fundamentals classes.",
    videos: [
      {
        id: "aO3uaGOu2Oo",
        title: "Beginner Friendly 20-Min Boxing Workout at Home (No Equipment)",
        channel: "NateBowerFitness",
        tag: "Shadowboxing"
      },
      {
        id: "VP5Ng9zAWGI",
        title: "Beginner Footwork Drills for Boxing",
        channel: "Precision Striking",
        tag: "Technique"
      }
    ]
  },
  {
    id: "dancing",
    name: "Dancing",
    subtitle: "Rhythm, Choreography & Expressive Cardio",
    pillar: "play",
    pillarLabel: "Play, Rhythm & Sport",
    source: "Whiteboard",
    intensity: "Moderate",
    intensityLevel: 3,
    duration: "20–60 min",
    frequency: "1–4x / week",
    accent: "#B5446E",
    icon: "💃",
    moods: ["social", "energize", "skill", "calm"],
    summary:
      "Moving to music unites cardio endurance, multi-limb coordination, memory, and pure joy—proven to be one of the single strongest neuroprotective habits for the brain.",
    whatItIs:
      "From hip-hop, salsa, bhangra, and contemporary to living-room dance cardio, dancing engages auditory rhythm centers, spatial navigation, motor sequencing, and emotional expression all at the same time—making 45 minutes of cardio fly by effortlessly.",
    bodyBenefits: [
      {
        title: "Joyful, High-Adherence Cardio",
        detail: "Elevates heart rate into Zone 2–3 effortlessly while burning energy without feeling like a chore."
      },
      {
        title: "Multi-Planar Coordination & Fluid Hips/Spine",
        detail: "Moves ribs, pelvis, ankles, and feet in spirals, lateral steps, and isolations rarely trained in linear gym exercises."
      },
      {
        title: "Dynamic Balance & Foot Strength",
        detail: "Turns, weight transfers, and rhythm changes keep ankles reactive and posture upright."
      }
    ],
    mindBenefits: [
      {
        title: "Unmatched Cognitive Reserve & Memory Protection",
        detail: "Landmark longitudinal studies found regular dancing lowered dementia risk more than almost any other leisure activity due to constant step recall + music synchronization."
      },
      {
        title: "Dopamine, Oxytocin & Mood Elevation",
        detail: "Music + movement triggers instant reward-circuit activation and melts social self-consciousness."
      },
      {
        title: "Emotional Expression Without Words",
        detail: "Lets you shake off emotional heaviness and reconnect with playfulness."
      }
    ],
    stats: { strength: 40, cardio: 78, mobility: 75, agility: 88, calm: 78 },
    gettingStarted: "Put on a 15-minute follow-along dance workout at home with nobody watching, or join a beginner social dance class (salsa, swing, hip-hop) for community connection.",
    videos: [
      {
        id: "Cw-Wt4xKD2s",
        title: "15 Min Happy Dance Workout — Burn Calories & Smile",
        channel: "Pamela Reif",
        tag: "Feel-Good Cardio"
      },
      {
        id: "5mvW8UfJGt0",
        title: "20-Min Follow-Along Hip-Hop Dance Cardio",
        channel: "POPSUGAR Fitness",
        tag: "Choreography"
      }
    ]
  },
  {
    id: "badminton",
    name: "Badminton",
    subtitle: "High-Speed Court Agility, Lunges & Reflexes",
    pillar: "play",
    pillarLabel: "Play, Rhythm & Sport",
    source: "Added Sport",
    intensity: "Moderate–High",
    intensityLevel: 4,
    duration: "45–90 min",
    frequency: "1–3x / week",
    accent: "#2563EB",
    icon: "🏸",
    moods: ["social", "energize", "skill"],
    summary:
      "The fastest racquet sport on earth—combining explosive split-steps, deep lunges, overhead kinetic whip, natural HIIT intervals, and rapid tactical anticipation.",
    whatItIs:
      "Badminton rallies alternate explosive 5–20 second bursts of multi-directional court coverage, jump smashes, and delicate net drops with brief pauses between points. Research consistently links racquet sports with some of the largest reductions in all-cause mortality of any sport.",
    bodyBenefits: [
      {
        title: "Natural Interval Cardio & Lower-Body Power",
        detail: "Repeated split-steps, deep chassé lunges, and recovery pushes sculpt strong glutes, quads, calves, and elite stamina."
      },
      {
        title: "Overhead Shoulder Mobility & Forearm Pronation Whip",
        detail: "Trains kinetic-chain power from legs through trunk rotation into crisp wrist/forearm snap."
      },
      {
        title: "360° Court Agility & Eye-Hand Speed",
        detail: "Tracks a shuttlecock decelerating from high speeds to feather-light net drops in fractions of a second."
      }
    ],
    mindBenefits: [
      {
        title: "High-Speed Anticipation & Pattern Recognition",
        detail: "Trains your brain to read an opponent's shoulder angle and footwork before the shuttle is even struck."
      },
      {
        title: "Social Camaraderie & Longevity",
        detail: "The Copenhagen City Heart Study found racquet sports topped longevity charts—blending vigorous intervals with rich social bonding."
      },
      {
        title: "Instant Flow & Playful Competition",
        detail: "Fast rallies command complete presence, wiping work stress clean within minutes."
      }
    ],
    stats: { strength: 60, cardio: 90, mobility: 70, agility: 98, calm: 62 },
    gettingStarted: "Learn the relaxed 'panhandle vs. forehand handshake' grip and the central 'split-step' rhythm—good footwork makes court coverage smooth and protects knees and Achilles tendons.",
    videos: [
      {
        id: "QvahQTlFRx4",
        title: "Badminton for Beginners: 7 Essential Tips",
        channel: "Badminton Insight",
        tag: "Essentials"
      },
      {
        id: "fBa08o5GEqw",
        title: "4-Corner Footwork — Step-By-Step Badminton Tutorial",
        channel: "Badminton Insight",
        tag: "Footwork Mastery"
      }
    ]
  },
  {
    id: "pickleball",
    name: "Pickleball",
    subtitle: "Tactical Touch, Quick Hands & Social Court Play",
    pillar: "play",
    pillarLabel: "Play, Rhythm & Sport",
    source: "Added Sport",
    intensity: "Low–Moderate",
    intensityLevel: 3,
    duration: "45–90 min",
    frequency: "1–4x / week",
    accent: "#0D9488",
    icon: "🏓",
    moods: ["social", "skill", "endurance"],
    summary:
      "Accessible, highly strategic paddle sport blending tennis angles, badminton net reflexes, and table-tennis touch—delivering sneaky cardio and effortless community.",
    whatItIs:
      "Played on a badminton-sized court with a perforated ball and solid paddle, pickleball centers around the Non-Volley Zone ('the kitchen'). Rather than pure overpowering serves, points are won through soft 'dinks,' patient third-shot drops, lightning-fast hand battles at the net, and lateral teamwork.",
    bodyBenefits: [
      {
        title: "Joint-Friendly Lateral Agility & Low Stance Endurance",
        detail: "Smaller court dimensions reduce heavy sprinting impact while building sustained quad/glute endurance in athletic ready stances."
      },
      {
        title: "Lightning Hand-Eye Reflexes & Fine Motor Touch",
        detail: "Kitchen-line volley exchanges sharpen rapid visual-motor reaction time and delicate force control."
      },
      {
        title: "Effortless 60–90 Minute Aerobic Volume",
        detail: "Keeps heart rate in a healthy fat-burning moderate zone for over an hour because games are so absorbing."
      }
    ],
    mindBenefits: [
      {
        title: "Tactical Patience Over Raw Force",
        detail: "Dinking rallies reward emotional poise, soft hands, and waiting for the right ball rather than rushing."
      },
      {
        title: "Social Connection & Belonging",
        detail: "Open-play doubles rotation makes pickleball one of the easiest ways to laugh, meet people, and combat isolation."
      },
      {
        title: "Fast Skill Ramp = Immediate Fun",
        detail: "Beginners can hold real rallies on day one, triggering quick competence and joyful consistency."
      }
    ],
    stats: { strength: 42, cardio: 72, mobility: 62, agility: 86, calm: 72 },
    gettingStarted: "Warm up calves, hips, and wrists for 5 minutes before playing, wear supportive court shoes (not thick running shoes) for lateral stability, and get to the kitchen line early!",
    videos: [
      {
        id: "fTvPYdKZqO0",
        title: "Pickleball Rules — Definitive Beginner's Guide to How to Play",
        channel: "PlayPickleball",
        tag: "Rules & Basics"
      },
      {
        id: "5bnLUkNb7PA",
        title: "10 Pickleball Tips Beginners Wish They Knew Earlier",
        channel: "Enhance Pickleball",
        tag: "Smart Strategy"
      }
    ]
  },
  {
    id: "swimming",
    name: "Swimming",
    subtitle: "Zero-Impact Full-Body Cardio, Breath & Hydro-Recovery",
    pillar: "stamina",
    pillarLabel: "Heart & Power",
    source: "Added Sport",
    intensity: "Moderate–High (Zero Impact)",
    intensityLevel: 3,
    duration: "30–50 min",
    frequency: "1–3x / week",
    accent: "#0284C7",
    icon: "🏊",
    moods: ["endurance", "recover", "calm", "strength"],
    summary:
      "Buoyant, full-body resistance + cardio where water supports 90% of your bodyweight while demanding rhythmic breath control, core rotation, and hydro-calm.",
    whatItIs:
      "Water is ~800 times denser than air, turning every pull and kick into smooth, concentric resistance across your lats, shoulders, core, and hips—with zero pounding on ankles, knees, or spine. At the same time, horizontal posture and hydrostatic water pressure aid venous return and calm the nervous system.",
    bodyBenefits: [
      {
        title: "Zero-Impact Full-Body Endurance & Upper-Back Strength",
        detail: "Builds broad lats, shoulders, core stability, and aerobic stamina while giving weight-bearing joints a complete break."
      },
      {
        title: "Lung Capacity & Hypoxic Breath Control",
        detail: "Rhythmic bilateral breathing against water pressure strengthens respiratory muscles (diaphragm & intercostals)."
      },
      {
        title: "Spinal Decompression & Active Recovery",
        detail: "Horizontal buoyancy unloads intervertebral discs and flushes leg swelling after heavy lifting or court sports."
      }
    ],
    mindBenefits: [
      {
        title: "'Blue Mind' Sensory Immersion",
        detail: "Submerging in water muffles external noise and digital distractions—leaving only rhythm, bubbles, and breath."
      },
      {
        title: "Forced Rhythmic Pranayama",
        detail: "Exhaling steadily underwater every 2–3 strokes acts like moving breathwork, soothing anxiety and racing thoughts."
      },
      {
        title: "Grace Over Force",
        detail: "Fighting the water exhausts you; streamlining and gliding teaches efficiency, relaxation, and effortless flow."
      }
    ],
    stats: { strength: 68, cardio: 92, mobility: 80, agility: 55, calm: 88 },
    gettingStarted: "Prioritize streamline body position and exhaling smoothly through your nose/mouth underwater so turning your head is just a quick, relaxed sip of air.",
    videos: [
      {
        id: "LeWgL5rHldo",
        title: "How To Swim Freestyle With (Almost) Zero Effort",
        channel: "Effortless Swimming",
        tag: "Freestyle Glide"
      },
      {
        id: "iirQv93FLnY",
        title: "How To Swim Breaststroke Correctly",
        channel: "MySwimPro",
        tag: "Stroke Technique"
      }
    ]
  }
];

window.WEEKLY_PRESETS = {
  balanced: {
    label: "Mind + Body Complete (Whiteboard Mix)",
    description: "Covers calm nervous system, joint armor, strength, Zone 2 heart, and joyful court play.",
    ids: ["meditation", "suryanamaskar", "strength", "mobility", "outdoor_zone2", "badminton"]
  },
  playful: {
    label: "Social, Sport & Flow",
    description: "High fun, agility, rhythm, and zero-impact recovery in the pool.",
    ids: ["pickleball", "badminton", "dancing", "swimming", "stretching"]
  },
  athletic: {
    label: "Hybrid Athlete & Skill",
    description: "Builds explosive power, relative bodyweight control, strength, and peak VO2 max.",
    ids: ["strength", "gymnastics_skill", "athletic_explosive", "combat_sports", "hiit", "mobility"]
  },
  calm: {
    label: "Stress Reset & Longevity",
    description: "Gently restores stiff joints, quietens mental chatter, and builds sustainable stamina.",
    ids: ["meditation", "yoga", "stretching", "swimming", "outdoor_zone2"]
  }
};
