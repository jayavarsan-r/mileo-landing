# RoadClaim — Typography & Color Reference

## Fonts

| Variable     | Stack                                              | Usage                  |
|--------------|----------------------------------------------------|------------------------|
| `--font`     | Geist, -apple-system, BlinkMacSystemFont, sans-serif | All body & UI text   |
| `--mono`     | Geist Mono, JetBrains Mono, monospace              | Labels, tags, eyebrows, code |

---

## Color Tokens

| Token              | Hex / Value                    | Usage                               |
|--------------------|-------------------------------|-------------------------------------|
| `--canvas`         | `#080B0E`                     | Page background                     |
| `--surface`        | `#0D1117`                     | Card / panel backgrounds            |
| `--surface-2`      | `#131A22`                     | Elevated surfaces                   |
| `--border`         | `rgba(255,255,255,0.07)`      | Dividers, card borders              |
| `--border-hover`   | `rgba(255,255,255,0.13)`      | Hovered borders                     |
| `--text-1`         | `rgba(255,255,255,1.0)` = `#FFFFFF` | Primary text                 |
| `--text-2`         | `rgba(255,255,255,0.68)`      | Secondary / body text               |
| `--text-3`         | `rgba(255,255,255,0.38)`      | Muted / disabled text               |
| `--accent`         | `#D4C84A`                     | Primary brand accent (gold/yellow)  |
| `--accent-glow`    | `rgba(212,200,74,0.35)`       | Glow shadows on accent elements     |
| `--cine-acc`       | `#D4C84A`                     | Yellow accent used throughout       |
| `--gold`           | `#F5A623`                     | Warm gold (alternate accent)        |
| `--teal`           | `#00DB9A`                     | Teal (available, not widely used)   |

### HowItWorks (inverse section)
| Element          | Color        |
|------------------|--------------|
| Background       | `#EDE9DF`    |
| Text             | `#080B0E`    |
| Year label       | `#8B7500`    |
| Pulse animation  | `#8B7500`    |

---

## Typography — Section by Section

### Navbar
| Element         | Font       | Size  | Weight | Color           | Text                    |
|-----------------|------------|-------|--------|-----------------|-------------------------|
| Logo            | `--font`   | 16px  | 700    | `#FFFFFF`       | "RoadClaim"             |
| Nav links       | `--font`   | 13px  | 500    | `rgba(255,255,255,0.62)` | Features / How It Works / Routes |
| CTA button      | `--font`   | 13px  | 700    | `#080B0E`       | "Join the Waitlist"     |

---

### Hero (ScrollVideoHero)
| Element          | Font     | Size            | Weight | Color                      | Text                              |
|------------------|----------|-----------------|--------|----------------------------|-----------------------------------|
| Beat 1 big number| `--font` | `clamp(120px,18vw,220px)` | 900 | `#FFFFFF`         | "847"                             |
| Beat 1 unit acc  | `--mono` | `clamp(11px,1.4vw,17px)` | 700 | `#D4C84A`         | "KM DOCUMENTED"                   |
| Beat 1 unit dim  | `--mono` | `clamp(9px,1.1vw,13px)`  | 400 | `rgba(255,255,255,0.38)` | "ACROSS 23 RIDES · OVER 3 YEARS" |
| Beat 2 big number| `--font` | same as Beat 1  | 900    | `#FFFFFF`                  | "09"                              |
| Beat 2 unit acc  | `--mono` | same            | 700    | `#D4C84A`                  | "TERRITORIES"                     |
| Beat 3 statement | `--font` | `clamp(40px,6vw,88px)` | 800 | `#FFFFFF`           | "Every road. Every territory. Forever yours." |
| Beat 4 brand     | `--font` | scales to fill  | 900    | `#FFFFFF`                  | "ROADCLAIM"                       |
| Corner label TL  | `--mono` | 9px             | 400    | `rgba(255,255,255,0.30)` | "WORLDWIDE"                       |
| Corner label TR  | `--mono` | 9px             | 400    | `rgba(255,255,255,0.30)` | "EST. 2024"                       |
| Corner label BL  | `--mono` | 9px             | 400    | `rgba(255,255,255,0.30)` | "BETA LAUNCH 2025"                |

---

### EditorialBreak
| Element   | Font     | Size             | Weight | Color       | Text                          |
|-----------|----------|------------------|--------|-------------|-------------------------------|
| Eyebrow   | `--mono` | 10px             | 400    | `#D4C84A`   | "A living travel diary"       |
| Headline  | `--font` | `clamp(52px,8vw,112px)` | 800 | `#FFFFFF` | "Every road. Yours forever." |

---

### StatsStrip
| Element      | Font     | Size              | Weight | Color        | Text             |
|--------------|----------|-------------------|--------|--------------|------------------|
| Stat number  | `--font` | `clamp(48px,6vw,80px)` | 800 | `#FFFFFF`  | "847+", "09", "∞" |
| Stat unit    | `--mono` | 10px              | 700    | `#D4C84A`    | "KM DOCUMENTED"  |
| Stat desc    | `--font` | 14px              | 400    | `rgba(255,255,255,0.45)` | "across all rides" |

---

### DiarySection
| Element        | Font     | Size                    | Weight | Color                      | Text                                      |
|----------------|----------|-------------------------|--------|----------------------------|-------------------------------------------|
| Eyebrow        | `--mono` | 10px                    | 400    | `#D4C84A`                  | "Your riding life, preserved"             |
| Headline       | `--font` | `clamp(72px,10vw,144px)`| 800    | `#FFFFFF`                  | "You'll forget. RoadClaim won't."        |
| Accent word    | `--font` | same                    | 800    | `#D4C84A`                  | "won't."                                  |
| Sub            | `--font` | 18px                    | 400    | `rgba(255,255,255,0.68)`   | "Every road you've ever ridden..."       |
| Phone label    | `--mono` | 9px                     | 400    | `rgba(255,255,255,0.20)`   | "Every ride. Saved forever."             |
| Chip date      | `--mono` | 9px                     | 400    | `#D4C84A`                  | "APR 14, 2022 · 6:43 AM"                 |
| Chip route     | `--font` | 17px                    | 700    | `rgba(255,255,255,0.95)`   | "Coorg Circuit"                           |
| Chip sub       | `--mono` | 10px                    | 400    | `rgba(255,255,255,0.30)`   | "247 km · yours forever"                  |
| Claim label    | `--mono` | 10px                    | 400    | `#D4C84A`                  | "RECORD" / "CLAIM" / "REVISIT"           |
| Claim desc     | `--font` | 14px                    | 400    | `rgba(255,255,255,0.38)`   | Descriptions under each label             |

---

### RoadTypoSection
| Element   | Font     | Size                    | Weight | Color      | Text                       |
|-----------|----------|-------------------------|--------|------------|----------------------------|
| Eyebrow   | `--mono` | 10px                    | 400    | `#D4C84A`  | "Your road. Your story."   |
| Headline  | `--font` | `clamp(56px,9vw,128px)` | 800    | `#FFFFFF`  | "Your road."               |
| Accent    | `--font` | same                    | 800    | `#D4C84A`  | "Your story."              |

---

### FeatureBento (Feature Rows)
| Element        | Font     | Size                    | Weight | Color                    | Text                         |
|----------------|----------|-------------------------|--------|--------------------------|------------------------------|
| Kicker         | `--mono` | 11px                    | 400    | `#D4C84A`                | "THE FEATURES"               |
| Row number     | `--mono` | 11px                    | 400    | `rgba(255,255,255,0.20)` | "01" / "02" / "03"           |
| Feature name   | `--font` | `clamp(36px,5vw,64px)`  | 800    | `#FFFFFF` → `#D4C84A` on hover | "Roads" / "Territories" / "Diary" |
| Feature stat   | `--mono` | 11px                    | 700    | `#D4C84A`                | "every road. yours."         |
| Feature body   | `--font` | 15px                    | 400    | `rgba(255,255,255,0.50)` | Descriptions                 |

---

### HowItWorks (inverse cream section)
| Element        | Font     | Size                     | Weight | Color              | Text                         |
|----------------|----------|--------------------------|--------|--------------------|------------------------------|
| Eyebrow        | `--mono` | 10px                     | 400    | `rgba(8,11,14,0.45)`| "The experience"             |
| Section title  | `--font` | `clamp(40px,5vw,64px)`   | 800    | `#080B0E`          | "Three things. One ride."    |
| Step number    | `--mono` | 11px                     | 400    | `rgba(8,11,14,0.30)`| "01" / "02" / "03"          |
| Step title     | `--font` | `clamp(60px,8vw,112px)`  | 800    | `#080B0E`          | "Ride." / "Claim." / "Remember." |
| Step tag       | `--mono` | 9px                      | 700    | `rgba(8,11,14,0.45)`| "Auto-detect · GPS tracking" |
| Step body      | `--font` | 15px                     | 400    | `rgba(8,11,14,0.58)`| Description text             |
| Ride log year  | `--mono` | 11px                     | 700    | `#8B7500`          | "2022" / "2023" / "——"      |
| Ride log route | `--mono` | 14px                     | 600    | `rgba(8,11,14,0.80)`| "Coorg Circuit"              |
| Ride log time  | `--mono` | 10px                     | 400    | `rgba(8,11,14,0.35)`| "APR 14 · 6:43 AM"           |
| Ride log km    | `--mono` | 13px                     | 700    | `rgba(8,11,14,0.55)`| "247 km"                     |
| Pulse row      | `--mono` | same                     | same   | `#8B7500` (animated)| "Your next ride · waiting"  |

---

### Marquee
| Element       | Font     | Size   | Weight | Color    | Text                       |
|---------------|----------|--------|--------|----------|----------------------------|
| Marquee items | `--font` | varies | 700    | `#FFFFFF`| Repeated taglines          |
| Separator     | n/a      | n/a    | n/a    | `#D4C84A`| "·"                        |

---

### WaitlistSection (inline)
| Element      | Font     | Size                     | Weight | Color                    | Text                         |
|--------------|----------|--------------------------|--------|--------------------------|------------------------------|
| Eyebrow      | `--mono` | 10px                     | 400    | `#D4C84A`                | "Founding Riders · 1,000 spots" |
| Headline     | `--font` | `clamp(72px,11vw,128px)` | 800    | `#FFFFFF`                | "Claim your world."          |
| Accent       | `--font` | same                     | 800    | `#D4C84A`                | "world."                     |
| Perk items   | `--font` | 15px                     | 400    | `rgba(255,255,255,0.65)` | Perk descriptions            |
| Note         | `--mono` | 11px                     | 400    | `rgba(255,255,255,0.25)` | "No spam. No noise."         |
| Input prefix | `--mono` | 18px                     | 400    | `#D4C84A`                | "›"                          |
| Input text   | `--font` | 16px                     | 400    | `#FFFFFF`                | Typed email address          |
| Submit btn   | `--font` | 17px                     | 800    | `#080B0E`                | "Claim your territory →"     |
| Success h    | `--font` | `clamp(80px,12vw,144px)` | 800    | `#FFFFFF` + `#D4C84A`   | "You're in."                 |

---

### WaitlistModal (popup)
| Element         | Font     | Size                | Weight | Color                    | Text                             |
|-----------------|----------|---------------------|--------|--------------------------|----------------------------------|
| Eyebrow         | `--mono` | 9px                 | 400    | `#D4C84A`                | "Founding Riders · 1,000 spots"  |
| Title           | `--font` | `clamp(28px,3.5vw,38px)` | 800 | `#FFFFFF`           | "Claim your founding spot."      |
| Sub             | `--font` | 14px                | 400    | `rgba(255,255,255,0.45)` | "Enter your email to lock in..." |
| Label           | `--font` | 12px                | 600    | `rgba(255,255,255,0.60)` | "Email Address"                  |
| Input           | `--font` | 15px                | 400    | `#FFFFFF`                | Typed email                      |
| Submit btn      | `--font` | 15px                | 800    | `#080B0E`                | "Claim your territory →"         |
| Footnote        | `--mono` | 11px                | 400    | `rgba(255,255,255,0.22)` | "No spam. No noise. Just your spot." |
| Right headline  | `--font` | `clamp(26px,3vw,34px)` | 800 | `#FFFFFF`             | "Every road you've ridden, claimed forever." |
| Right accent    | `--font` | same                | 800    | `#D4C84A`                | "claimed forever."               |
| Perk items      | `--font` | 14px                | 400    | `rgba(255,255,255,0.65)` | Perk descriptions                |
| Riders label    | `--mono` | 10px                | 400    | `rgba(255,255,255,0.28)` | "247 riders already claimed"     |
| Success h       | `--font` | `clamp(52px,6vw,72px)` | 800 | `#FFFFFF` + `#D4C84A` | "You're in."                    |

---

### Footer
| Element      | Font     | Size  | Weight | Color                    | Text                  |
|--------------|----------|-------|--------|--------------------------|-----------------------|
| Brand name   | `--font` | 16px  | 700    | `#FFFFFF`                | "RoadClaim"           |
| Tagline      | `--font` | 14px  | 400    | `rgba(255,255,255,0.40)` | Tagline text          |
| Link items   | `--font` | 13px  | 400    | `rgba(255,255,255,0.50)` | Nav links             |
| Copyright    | `--mono` | 11px  | 400    | `rgba(255,255,255,0.25)` | "© 2025 RoadClaim"   |
