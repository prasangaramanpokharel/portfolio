import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const sql = neon(process.env.DATABASE_URL!);

interface BlogPostSeed {
  title: string;
  slug: string;
  excerpt: string;
  category_id: number;
  author_id: number;
  cover_image: string;
  cover_image_alt: string;
  published: boolean;
  published_at: string;
  tags: string[];
  content: string;
}

const remainingBlogs: BlogPostSeed[] = [
  // --- BLOG #2: US / NBA TREND ---
  {
    title: "Trail Blazers 136, Lakers 129: Inside Damian Lillard's Clutch Dagger and the NBA's Real-Time Tracking Architecture",
    slug: "trail-blazers-lakers-dame-clutch-nba-real-time-tracking-architecture",
    excerpt: "Analyzing the Trail Blazers' electrifying 136-129 victory over the Lakers at Crypto.com Arena: Damian Lillard's iconic dagger, Luka Dončić's 41-point effort, and how Second Spectrum optical tracking and spatial telemetry compute shot probabilities in sub-50ms.",
    category_id: 20, // System Architecture
    author_id: 1,
    cover_image: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=1200",
    cover_image_alt: "Professional basketball arena under intense stadium lighting",
    published: true,
    published_at: new Date(Date.now() - 3600000 * 3).toISOString(),
    tags: ["NBA", "Damian Lillard", "Trail Blazers", "Lakers", "Spatial Telemetry", "Computer Vision", "Real-Time Systems"],
    content: `
# Trail Blazers 136, Lakers 129: Lillard's Return Dagger & The Real-Time Sports Telemetry Stack

On Tuesday night, **October 27, 2026**, the basketball world was treated to an early-season classic at Crypto.com Arena in Los Angeles. In a battle between two unbeaten squads, the **Portland Trail Blazers edged the Los Angeles Lakers 136–129**, handing Los Angeles their first loss while pushing Portland's record to an unblemished 3–0 (#RipCity).

While **Luka Dončić** poured in a game-high **41 points and 9 assists** for the Lakers and Austin Reaves chipped in 26, the night belonged to **Damian Lillard**. Wearing the Portland jersey once more, Lillard capped a 21-point outing with trademark poise: stepping back behind a screen and drilling a cold-blooded, 29-foot dagger with **42.8 seconds remaining** to establish an insurmountable six-point lead.

Beyond the box score, modern sports like the NBA are increasingly powered by distributed computing systems, spatial computer vision, and low-latency analytics pipelines that transform every cut, pass, and defensive rotation into actionable engineering data.

---

## Game Recap: Key Numbers & Turning Points

\`\`\`
FINAL SCORE:
Portland Trail Blazers   136  (3-0)
Los Angeles Lakers        129  (3-1)
\`\`\`

| Key Performer | Team | Statline | Impact Rating |
|---|---|---|---|
| **Damian Lillard** | Trail Blazers | 21 PTS, 6 AST, 4 3PM (Game-clinching 3PT at 0:42) | +14 Net Rating |
| **Ja Morant** | Trail Blazers | 23 PTS, 8 AST, 4 REB | Relentless downhill rim pressure |
| **Deni Avdija** | Trail Blazers | 23 PTS, 7 REB, 3 STL | Two-way wing defense on Dončić |
| **Jrue Holiday** | Trail Blazers | 22 PTS, 5 AST | Perimeter containment |
| **Luka Dončić** | Lakers | 41 PTS, 9 AST, 8 REB | Elite offensive creation |
| **Austin Reaves** | Lakers | 26 PTS, 5 REB, 4 AST | Secondary scoring spark |

With officiating crew chief **Scott Foster** overseeing a whistle-heavy third quarter that drew fervent online discourse, the Blazers relied on their four-guard scoring rotation and switchable wing containment to weather a ferocious 18-6 fourth-quarter run led by Dončić.

---

## The Engineering Architecture: How Modern Arenas Track Every Millisecond

Have you ever wondered how broadcast graphics display shot probabilities, defensive contest distances, and player sprint velocities in real-time?

### 1. Optical Tracking with Second Spectrum & Hawk-Eye
Every NBA arena is equipped with an array of **multi-camera synchronous rigs (typically 12 to 14 4K cameras running at 60fps to 120fps)** calibrated to millimeter precision:
- **Pose Estimation**: Deep learning models identify 29 skeletal landmarks on all 10 players and the ball 60 times per second.
- **Ball Trajectory Physics**: Optical sensors track the seam rotation and 3D parabolic trajectory of the basketball, computing expected shot conversion rates while the ball is still in mid-air.

\`\`\`mermaid
flowchart LR
    A[12x 4K Ultra-Sync Arena Cameras] --> B[Edge Computer Vision GPU Nodes]
    B --> C[3D Skeletal Mesh & Ball Physics Solver]
    C --> D[Sub-50ms Kafka Stream]
    D --> E[Broadcast AR Graphics & Team Bench Tablets]
\`\`\`

### 2. Low-Latency Kafka Stream & Spatial Calculations
Here is a conceptual look at how spatial tracking events are filtered and analyzed at the edge:

\`\`\`typescript
interface SpatialCoordinate {
  x: number; // Court width: 0 to 50 ft
  y: number; // Court length: 0 to 94 ft
  z: number; // Rim height elevation: 0 to 15 ft
}

interface PlayerTelemetry {
  playerId: string;
  jerseyNumber: number;
  position: SpatialCoordinate;
  velocityFps: number;
}

export function calculateContestSeparation(
  shooter: PlayerTelemetry,
  defenders: PlayerTelemetry[]
): { closestDefender: PlayerTelemetry; separationFeet: number; isContested: boolean } {
  let minDistance = Infinity;
  let primaryDefender = defenders[0];

  for (const defender of defenders) {
    const dx = shooter.position.x - defender.position.x;
    const dy = shooter.position.y - defender.position.y;
    const distance = Math.hypot(dx, dy);

    if (distance < minDistance) {
      minDistance = distance;
      primaryDefender = defender;
    }
  }

  // NBA defines closely contested shots as under 3.5 feet separation
  return {
    closestDefender: primaryDefender,
    separationFeet: Math.round(minDistance * 10) / 10,
    isContested: minDistance < 3.5,
  };
}
\`\`\`

---

## Takeaways for Developers & Analysts

1. **High-Frequency Sensor Ingestion**: Real-time sports platforms process roughly **2.5 million coordinate points per 48-minute game**. Building systems that handle this throughput requires zero-allocation memory buffers and WebSockets/WebTransport.
2. **Deterministic Time-Syncing**: Aligning broadcast video feeds with mathematical analytics requires synchronized SMPTE timecodes across every server node.
3. **The Human Element Remains King**: Even with AI defensive predictions, split-second execution—like Damian Lillard pulling up from deep range with the shot clock winding down—proves that instincts and clutch mastery remain irreplaceable.
    `.trim()
  },

  // --- BLOG #3: UK / BALLON D'OR TREND ---
  {
    title: "Harry Kane's Historic 2026 Ballon d'Or Victory: Deconstructing the Data Behind Football's Ultimate Crown",
    slug: "harry-kane-2026-ballon-dor-victory-football-analytics-data",
    excerpt: "A deep analysis of the 70th Ballon d'Or ceremony at the London Palladium: Harry Kane ends England's 25-year drought, edging Kylian Mbappé and Lamine Yamal after a 73-goal season powered by modern Expected Goals (xG) metrics and algorithmic tracking.",
    category_id: 22, // Web Performance / Analytics
    author_id: 1,
    cover_image: "https://images.pexels.com/photos/47730/the-ball-stadion-football-the-pitch-47730.jpeg?auto=compress&cs=tinysrgb&w=1200",
    cover_image_alt: "Professional soccer pitch and illuminated grandstands under evening floodlights",
    published: true,
    published_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    tags: ["Ballon d'Or", "Harry Kane", "Kylian Mbappe", "Football Analytics", "xG Metrics", "Data Science", "Sports Intelligence"],
    content: `
# Harry Kane's Historic 2026 Ballon d'Or: The Data Behind Football's Most Prestigious Night

On the evening of **October 26, 2026**, the historic London Palladium was the epicenter of world sport as the **70th edition of the Ballon d'Or ceremony** took place. For the first time in a quarter of a century—since Michael Owen hoisted the golden sphere in 2001—an English footballer stood atop the global summit.

**Harry Kane was officially crowned the 2026 Men's Ballon d'Or winner**, culminating an astonishing season of individual dominance, clinical finishing, and team leadership. Real Madrid superstar **Kylian Mbappé** placed second, while 19-year-old Barcelona sensation **Lamine Yamal** captured third alongside the prestigious Kopa Trophy for the world's best young player. In the women's category, Barcelona maestro **Alexia Putellas** claimed a record-extending third *Ballon d'Or Féminin*.

---

## 2026 Men's Ballon d'Or Voting & Standings

| Rank | Player | Club / Nation | Key Achievements |
|---|---|---|---|
| 🥇 **1st** | **Harry Kane** | Bayern Munich / England | 73 Goals in all comps, European Golden Boot, Bundesliga Champion |
| 🥈 **2nd** | **Kylian Mbappé** | Real Madrid / France | 54 Goals, La Liga Champion, UEFA Champions League Golden Boot |
| 🥉 **3rd** | **Lamine Yamal** | Barcelona / Spain | 24 Assists, Euro Star, Kopa Trophy Winner 2026 |
| 4th | **Erling Haaland** | Manchester City / Norway | Premier League Golden Boot |
| 5th | **Jude Bellingham** | Real Madrid / England | 28 G+A, Supercopa Winner |

Despite dramatic scenes outside the Palladium and an hour-long start delay that ignited social platforms, the final vote reflected an undisputed quantitative reality: Kane's 2025–26 campaign shattered European offensive standards.

---

## Deconstructing the Numbers: How Advanced Metrics Quantify Greatness

Modern football scouting and award deliberation have evolved far beyond basic goals and assists. Today's analysts use machine learning-derived Expected Metrics:

### 1. Expected Goals (xG) Overperformance
Kane's 73-goal season wasn't simply a product of high volume; it was an unprecedented exhibition of ball-striking efficiency:

- **Total Non-Penalty xG**: 48.2
- **Actual Non-Penalty Goals**: 61
- **xG Delta**: **+12.8** (The highest finishing efficiency index recorded in the top five European leagues since 2012).

\`\`\`mermaid
graph LR
    subgraph Data Input
        A[Shot Location & Angle]
        B[Goalkeeper Positioning]
        C[Defensive Pressure Radius]
        D[Body Part & Assist Type]
    end

    subgraph Neural Inference Model
        E[Spatial Shot Trajectory Engine]
    end

    subgraph Output Metric
        F[Expected Goal Value - 0.00 to 0.99 xG]
    end

    A --> E
    B --> E
    C --> E
    D --> E
    E --> F
\`\`\`

### 2. Dual-Threat Playmaking (Expected Threat - xT)
Unlike traditional target forwards, Kane averaged **3.8 progressive passes per 90 minutes** and led Europe in open-play passing sequences ending in shots from outside the penalty box:

\`\`\`typescript
// Mathematical model for calculating Expected Threat (xT) transition matrix
interface PitchZone {
  zoneX: number; // 0 to 15 (pitch divided into 16 vertical strips)
  zoneY: number; // 0 to 11 (pitch divided into 12 horizontal channels)
  baseThreatProbability: number;
}

export function computePassThreatDelta(
  startZone: PitchZone,
  endZone: PitchZone,
  passCompletionConfidence: number
): number {
  // Threat differential weighted by completion accuracy
  const rawDelta = endZone.baseThreatProbability - startZone.baseThreatProbability;
  
  if (rawDelta <= 0) return 0; // Backwards or neutral lateral circulation
  return Number((rawDelta * passCompletionConfidence).toFixed(4));
}
\`\`\`

---

## Mbappé's Reaction & The Narrative Shift

Cameras inside the Palladium captured Kylian Mbappé maintaining stoic composure as Thierry Henry announced Kane's name, followed by a succinct post on X that amassed tens of thousands of reposts within minutes.

The narrative represents a shifting of the guard: where Ballon d'Or races were once defined strictly by Champions League knockout trophies, the 2026 voting jury demonstrated a growing appreciation for sustained week-in, week-out analytical perfection across domestic and continental campaigns.

### The Takeaway
Harry Kane's triumph at age 33 is proof that positional intelligence, biomechanical longevity, and data-backed tactical flexibility can outmaneuver raw athletic velocity at the pinnacle of global sports.
    `.trim()
  },

  // --- BLOG #4: INDIA / SAMSUNG GALAXY F70 TREND ---
  {
    title: "Samsung Galaxy F70 5G at ₹17,999: Disrupting the Mid-Range Smartphone Market with Hardware OIS & Super AMOLED",
    slug: "samsung-galaxy-f70-5g-flipkart-launch-ois-hardware-specs",
    excerpt: "An in-depth breakdown of the Samsung Galaxy F70 5G launch on Flipkart at ₹17,999 (#GalaxyF70at17999onFK): Analyzing the 50MP No Shake OIS camera, Exynos 1330 silicon, Gorilla Glass Victus build, and the engineering behind sub-₹20,000 flagship democratization.",
    category_id: 7, // Mobile
    author_id: 1,
    cover_image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200",
    cover_image_alt: "Sleek modern smartphone showcasing vibrant edge-to-edge display",
    published: true,
    published_at: new Date(Date.now() - 3600000 * 1).toISOString(),
    tags: ["Samsung", "Galaxy F70", "Smartphones", "Mobile Hardware", "Camera OIS", "Flipkart Launch", "Exynos"],
    content: `
# Samsung Galaxy F70 5G: Democratizing Flagship Hardware at ₹17,999

The competitive Indian mid-range smartphone arena witnessed a seismic launch this week as the **Samsung Galaxy F70 5G** made its official retail debut on **Flipkart**. Under the viral campaign hashtag \`#GalaxyF70at17999onFK\`, the device introduces premium features historically reserved for upper-tier flagships to a disruptive sub-₹18,000 price point.

Priced effectively at **₹17,999** with launch bank offers for the 4GB + 128GB configuration (and higher-tier variants scaling to 8GB RAM), the F70 targets power users, student creators, and mobile gamers who demand uncompromised photography and battery endurance without paying flagship premiums.

---

## Technical Specifications: At a Glance

| Component | Specification | Competitive Edge |
|---|---|---|
| **Display** | 6.7-inch FHD+ Super AMOLED, 90Hz Refresh Rate | True blacks, infinite contrast, outdoor readability |
| **Primary Camera** | **50MP "No Shake Cam" with Optical Image Stabilization (OIS)** | Hardware shake cancellation in low-light photography |
| **Secondary Cameras**| 5MP Ultra-Wide + 2MP Macro + 13MP Front Selfie | Versatile multi-angle focal lengths |
| **Processor** | Samsung Exynos 1330 (5nm Octa-Core Architecture) | Efficient 5nm thermal management & power curves |
| **Battery & Charging** | 5,000 mAh Li-Po with 25W Fast Charging | Full 1.5-day mixed-usage battery life |
| **Build & Protection**| **Corning Gorilla Glass Victus**, IP54 Dust & Water Resistance | Drop durability unprecedented in this price bracket |
| **Chassis Profile** | 7.5mm Ultra-Slim Body | Ergonomic in-hand feel with minimal palm fatigue |
| **Colors** | Bold Black, Vivid Violet | Matte anti-fingerprint polycarbonate finish |

---

## Engineering Focus: Why Hardware OIS Matters in 2026

For years, budget smartphones relied on Electronic Image Stabilization (EIS)—software algorithms that crop the video frame and perform digital warping to mask hand tremors. The Galaxy F70 eliminates this compromise by installing a **physical voice-coil motor (VCM) Optical Image Stabilization (OIS)** assembly on its 50MP sensor:

\`\`\`
[Lens Barrel Assembly]
       │
   [Gyroscope Sensor]  ───> Detects angular pitch & yaw velocity (1,000 samples/sec)
       │
[Voice Coil Actuator] ───> Shifts lens elements physically in the opposite direction
       │
[50MP CMOS Image Plane] ───> Captures motion-blur-free photons with 2x longer exposure
\`\`\`

### Real-World Benefits of Hardware OIS:
1. **Low-Light Nightography**: Because the lens remains steady mechanically, the shutter can remain open for up to **1/4th of a second** without blurring, capturing up to **300% more light** than EIS-only sensors.
2. **Smooth 4K Handheld Video**: Walking and panning shots look cinematic and natural, free of the unpleasant "jello effect" common to aggressive software cropping.

---

## Thermal and Silicon Efficiency: Exynos 1330 Architecture

The Exynos 1330 SoC is fabricated on Samsung's refined **5nm FinFET process**, featuring a dual-cluster CPU layout:
- **2x ARM Cortex-A78 cores clocked at 2.4 GHz** for demanding application launch cycles and gaming.
- **6x ARM Cortex-A55 cores clocked at 2.0 GHz** for background threads, messaging, and audio decoding.
- **Mali-G68 MP2 GPU** delivering consistent 60fps rendering in casual titles with minimal thermal throttling.

\`\`\`typescript
// Benchmark simulation comparison: Battery endurance index under sustained 5G streaming
interface DeviceBatteryProfile {
  model: string;
  batteryCapacityMah: number;
  chipsetProcessNm: number;
  displayType: 'LCD' | 'AMOLED';
  screenOnTimeHours: number;
}

const galaxyF70Profile: DeviceBatteryProfile = {
  model: 'Samsung Galaxy F70 5G',
  batteryCapacityMah: 5000,
  chipsetProcessNm: 5,
  displayType: 'AMOLED',
  screenOnTimeHours: 9.4,
};
\`\`\`

---

## Verdict: The New Standard for Value Engineering

With Gorilla Glass Victus drop resilience, an IP54 weather rating, native Samsung Wallet (Tap & Pay) NFC integrations, and four years of guaranteed security patches, the Galaxy F70 5G demonstrates that premium engineering is no longer exclusive to four-figure flagships. It cements Samsung's aggressive push to dominate the value-conscious segment across India's tier-1 and tier-2 markets.
    `.trim()
  },

  // --- BLOG #5: JAPAN / VIRAL DIALECT & KOGARASHI TREND ---
  {
    title: "#出身地当てます & 木枯らし1号: Decoding Japan's Viral Dialectology Algorithm & Winter Awakening",
    slug: "shusshinchi-atemasu-kogarashi-japan-viral-dialectology-ai",
    excerpt: "Exploring the twin viral trends dominating Japanese social feeds: How the #出身地当てます dialectology decision tree predicts prefectural origins with 100% purity, and the cultural meteorology of 木枯らし1号 (Kogarashi No. 1) marking winter's arrival.",
    category_id: 19, // AI & Agents
    author_id: 1,
    cover_image: "https://images.pexels.com/photos/161251/senso-ji-temple-japan-kyoto-161251.jpeg?auto=compress&cs=tinysrgb&w=1200",
    cover_image_alt: "Traditional Japanese architecture juxtaposed with misty autumn foliage and modern sky",
    published: true,
    published_at: new Date(Date.now() - 3600000 * 0.5).toISOString(),
    tags: ["Japan Trends", "Natural Language Processing", "Dialectology", "Decision Trees", "Social Algorithms", "Kogarashi", "Viral Tech"],
    content: `
# #出身地当てます & 木枯らし1号: When Algorithmic Dialectology Meets Japan's First Winter Gale

In late **October 2026**, timelines across Japan's digital landscape became captivated by a fascinating intersection of data science, linguistic culture, and seasonal meteorology. Two dominant topics surged to the very top of local and global trending charts:

1. **#出身地当てます** (*"I Will Guess Your Birthplace"*): A viral interactive quiz that predicts an individual's native prefecture with eerie accuracy using a series of binary linguistic and cultural questions.
2. **木枯らし1号** (*Kogarashi No. 1*): The official meteorological bulletin issued by the Japan Meteorological Agency (JMA) announcing the first fierce northwesterly winter gale of the season.

The convergence of these trends—fueled by screenshots showing results like *"Purity 100% Kanagawa Resident"* (純度100% 神奈川県民) and *"Answer Combinations: 1 in 8,400"* (答えの組み合わせ)—offers a textbook case study in how simple decision-tree algorithms can captivate national attention.

---

## How #出身地当てます Works: The Engineering Behind Algorithmic Dialectology

At its core, the viral phenomenon isn't magic; it is an elegant implementation of **probabilistic linguistic classification** and **hierarchical decision trees**.

\`\`\`mermaid
flowchart TD
    A["Question 1: Broad Regional Split (Kanto vs Kansai Vocabulary)"]
    B["Question 2: Sub-dialect Granularity (e.g., Hokuriku vs Chubu)"]
    C["Question 3: Local Food & School Vernacular (Gotoshi Terms)"]
    D["Extra Round: Micro-Isogloss Boundary Resolver"]
    E["Final Output: Prefecture & Purity Score (%)"]

    A --> B
    B --> C
    C --> D
    D --> E
\`\`\`

### 1. Linguistic Isoglosses as Classification Features
Japan's 47 prefectures possess remarkably distinct micro-dialects (*hogen*), regional accents, and colloquial vocabulary that demarcate sharp geographic borders known in linguistics as **isoglosses**:
- **Grammatical Markers**: For instance, whether one uses *~daro* (Kanto), *~yaro* (Kansai), or *~jarou* (Chugoku).
- **School Culture Terms**: What students call the blue plastic seating mats, sports day games, or blackboard cleaners vary sharply between neighboring prefectures like Tokyo, Kanagawa, and Saitama.
- **Micro-Vernacular**: Using terms like *naosu* (meaning "to repair" in Tokyo, but "to put away" in western Japan).

### 2. A Minimal Decision Tree Classifier in Code
Here is how a simplified dialectology classification node evaluates user responses:

\`\`\`typescript
interface DialectQuestion {
  id: string;
  questionJa: string;
  optionA: { label: string; weightVector: Record<string, number> };
  optionB: { label: string; weightVector: Record<string, number> };
}

export function computePrefecturePurity(
  answers: { questionId: string; selectedOption: 'A' | 'B' }[],
  prefectureList: string[]
): { topPrefecture: string; purityScore: number } {
  const scores: Record<string, number> = {};
  prefectureList.forEach(p => (scores[p] = 0));

  for (const ans of answers) {
    const question = getQuestionById(ans.questionId);
    const chosenVector = ans.selectedOption === 'A' 
      ? question.optionA.weightVector 
      : question.optionB.weightVector;

    for (const [pref, weight] of Object.entries(chosenVector)) {
      if (scores[pref] !== undefined) {
        scores[pref] += weight;
      }
    }
  }

  // Find candidate with maximum likelihood
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [topPref, topScore] = sorted[0];
  const totalScore = Object.values(scores).reduce((acc, v) => acc + v, 0);

  const purityPercent = Math.min(100, Math.round((topScore / (totalScore || 1)) * 100));

  return {
    topPrefecture: topPref,
    purityScore: purityPercent,
  };
}
\`\`\`

---

## Enter "木枯らし1号": The Cultural Meteorology of Winter's Arrival

While users playfully debated their quiz accuracy, the Japan Meteorological Agency officially placed the atmospheric shift on record with **木枯らし1号 (Kogarashi No. 1)**.

### Meteorological Criteria for Kogarashi 1-go:
1. **Timeframe**: Must occur between the seasonal transition points of *Risshu* (Early Autumn) and *Toji* (Winter Solstice)—typically late October to November.
2. **Atmospheric Pressure Pattern**: A classic winter pattern where high pressure dominates the west (*Seiko-Todai*) while low pressure sits over the Pacific.
3. **Wind Velocity**: Maximum wind speed must exceed **8.0 meters per second** originating from the north to northwest quadrant.

The declaration prompts nationwide seasonal shifts: department stores change window displays, convenience stores prepare steaming hot *oden* and *steamed buns*, and social feeds buzz with reflections on autumn's swift departure.

---

## Why These Trends Took Over Social Feeds

1. **Low Friction, High Shareability**: The #出身地当てます quiz requires under 60 seconds to complete, providing clean, branded image cards that fit the visual culture of X.
2. **Identity & Nostalgia**: Nothing triggers spontaneous social conversation like validating childhood regional pride or laughing over idioms that participants thought were standard Japanese until moving away.
3. **Collective Seasonal Cadence**: In an increasingly digitized world, natural markers like *Kogarashi No. 1* anchor millions of people in a shared environmental and cultural rhythm.
    `.trim()
  }
];

async function main() {
  console.log(`Starting to seed ${remainingBlogs.length} regional live trend blog posts...`);

  for (const blog of remainingBlogs) {
    const [existing] = await sql`SELECT id FROM posts WHERE slug = ${blog.slug}`;
    let postId: number;

    if (existing) {
      console.log(`[Updating post] ${blog.title}`);
      postId = existing.id;
      await sql`
        UPDATE posts 
        SET 
          title = ${blog.title},
          content = ${blog.content},
          excerpt = ${blog.excerpt},
          category_id = ${blog.category_id},
          cover_image = ${blog.cover_image},
          cover_image_alt = ${blog.cover_image_alt},
          published = ${blog.published},
          published_at = ${blog.published_at},
          updated_at = NOW()
        WHERE id = ${postId}
      `;
    } else {
      console.log(`[Inserting new post] ${blog.title}`);
      const [inserted] = await sql`
        INSERT INTO posts (
          title, slug, excerpt, content, category_id, author_id, 
          cover_image, cover_image_alt, published, published_at
        ) VALUES (
          ${blog.title}, ${blog.slug}, ${blog.excerpt}, ${blog.content}, 
          ${blog.category_id}, ${blog.author_id}, ${blog.cover_image}, 
          ${blog.cover_image_alt}, ${blog.published}, ${blog.published_at}
        )
        RETURNING id
      `;
      postId = inserted.id;
    }

    // Insert tags
    for (const tagName of blog.tags) {
      const slug = tagName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      let [tag] = await sql`SELECT id FROM tags WHERE slug = ${slug}`;
      if (!tag) {
        [tag] = await sql`INSERT INTO tags (name, slug) VALUES (${tagName}, ${slug}) RETURNING id`;
      }
      await sql`
        INSERT INTO post_tags (post_id, tag_id)
        VALUES (${postId}, ${tag.id})
        ON CONFLICT DO NOTHING
      `;
    }

    console.log(`✅ Seeded post ID ${postId}: /blog/${blog.slug}`);
  }

  const [totalCount] = await sql`SELECT count(*) FROM posts WHERE published = true`;
  console.log(`\n🎉 All live trend blogs successfully seeded! Total published posts in database: ${totalCount.count}`);
}

main().catch(err => {
  console.error('Error seeding remaining blogs:', err);
  process.exit(1);
});
