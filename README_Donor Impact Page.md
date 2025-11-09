# DonorImpact Page - AI Training Dataset

## Overview
This dataset contains the **DonorImpact page** from Where Hope Lives, showcasing an advanced scroll-driven storytelling experience with Apple-inspired animations.

## The DonorImpact Page

### 🎯 Purpose
A donor engagement page that visualizes the survivor journey from arrival to independence, with integrated impact metrics that reveal as the user scrolls.

### ✨ Key Features

#### 1. **Scroll-Triggered Timeline**
- Vertical progress line that fills as user scrolls
- 4 milestone cards that animate into view sequentially
- Each milestone has:
  - Icon badge that scales and changes color
  - Story quote from survivor perspective
  - Impact statistic (animated counter)
  - Background imagery with gradient overlay

#### 2. **Apple-Style Animations**
```javascript
// Custom easing curve
cubic-bezier(0.25, 0.1, 0.25, 1)

// Timing
- Cards: 500ms fade + translate
- Stat blocks: 500ms fade + translate
- Progress line: 300ms height animation
- Counters: 2000ms count-up with easing
```

#### 3. **Milestone Structure**
```
Week One (Arrival & Safety)
├── Image: embrace.jpg
├── Quote: "From the moment I arrived..."
└── Stat: 450+ Survivors Served Since 2008

Healing (Month 3)
├── Image: therapy-session.jpg
├── Quote: "Therapy helped me understand..."
└── Stat: 85% Employed After 1 Year

Skills (Month 6)
├── Image: vocational-training.jpg
├── Quote: "Learning new skills gave me hope..."
└── Stat: 5400+ Therapy Hours

Independence (Month 12)
├── Image: woman-ocean-hope.jpg
├── Quote: "Today, I have my own apartment..."
└── Stat: 100% Dedicated Support
```

#### 4. **Responsive Layout**
- **Mobile**: 
  - Left-aligned timeline with single column
  - Stacked content (story above, stat below)
  - Smaller font sizes (text-2xl → text-4xl)
  
- **Desktop**: 
  - Left-aligned timeline with wider cards
  - Side-by-side layout (story left, stat right)
  - Larger impact numbers (text-5xl)

### 🎨 Design Patterns

#### Background Images
```tsx
// Each milestone has a background image
<div className="absolute inset-0 z-0">
  <img src={milestone.image} className="w-full h-full object-cover" />
  <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/50 to-white/20" />
</div>
```

**Why this works:**
- Images provide emotional context
- Gradient overlay ensures text readability
- Left side more opaque (where text sits)
- Right side more transparent (shows image)

#### Animated Counters
```tsx
<AnimatedCounter 
  end={450} 
  suffix="+" 
  className="font-serif font-bold text-4xl md:text-5xl text-[#2B8EBF]"
/>
```

**Animation logic:**
- Triggers on viewport entry (Intersection Observer)
- Counts from 0 → target over 2 seconds
- 60 steps for smooth motion
- Only animates once (hasAnimated flag)

#### Scroll Progress Calculation
```tsx
const scrolled = windowHeight - rect.top;
const progress = Math.min(100, Math.max(0, (scrolled / timelineHeight) * 100));
```

**Milestones trigger at:**
- 5% - Week One
- 35% - Healing
- 60% - Skills  
- 85% - Independence

### 🎭 Component Hierarchy

```
DonorImpact (page)
├── Hero Section
│   └── FadeIn animations with staggered delays
├── DynamicTimeline (main feature)
│   ├── Vertical progress line
│   └── Milestone cards (x4)
│       ├── Background image + gradient
│       ├── Milestone dot (animated)
│       ├── Story content (left)
│       └── Stat block with AnimatedCounter (right)
├── DonorSpotlightCarousel
│   └── Partner testimonials
└── Final CTA Section
```

### 🔧 Technical Implementation

#### State Management
```tsx
const [scrollProgress, setScrollProgress] = useState(0);
const timelineRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const handleScroll = () => {
    // Calculate scroll progress
    // Update state
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

#### Milestone Data Structure
```tsx
const milestones = [
  { 
    id: 1, 
    title: "Week One", 
    subtitle: "Arrival & Safety", 
    quote: "...",
    icon: Heart,
    completed: scrollProgress > 5,
    image: "/embrace.jpg",
    stat: { number: 450, suffix: "+", label: "...", sublabel: "..." }
  },
  // ... more milestones
];
```

### 🎨 Color & Typography

**Colors:**
- Primary Blue: `#2B8EBF` - Headlines, icons, stat numbers
- Accent Gold: `#D4A574` - Subtitles, progress gradient
- Background: White/translucent cards (`bg-white/98`)
- Text: Gray-700 for body, Gray-600 for supporting text

**Typography:**
- Headlines: `font-serif font-bold text-2xl md:text-3xl` (Crimson Pro)
- Subtitles: `text-xs md:text-sm uppercase tracking-wide` (Inter)
- Body: `text-base md:text-lg italic` (Inter)
- Stats: `text-4xl md:text-5xl font-serif` (Crimson Pro)

### 📱 Mobile Optimizations

1. **Spacing**: `pl-16 pr-6` on mobile, `md:pl-28` on tablet+
2. **Typography**: Scales from `text-xs` → `md:text-sm`
3. **Layout**: Vertical stacking on mobile, horizontal on desktop
4. **Images**: Maintain aspect ratio, lazy loaded
5. **Touch targets**: Min 44x44px for milestone dots

### 🚀 Performance

- **Passive scroll listeners**: `{ passive: true }`
- **Lazy image loading**: `loading="lazy"`
- **GPU acceleration**: `translate3d`, `willChange`
- **Debounced calculations**: Only updates on actual scroll
- **Single observer**: Reused for all animations

## File Structure

```
donor_impact_dataset/
├── README.md                    # This file
├── package.json                 # Dependencies
├── DonorImpact.tsx             # Main page component
├── components/
│   ├── StandardButtons.tsx      # PrimaryButton, SecondaryButton, etc.
│   ├── card.tsx                 # Card component wrapper
│   └── button.tsx               # Base button component
├── styles/
│   └── index.css                # Global styles, animations, design system
└── config/
    └── components.json          # Design system configuration
```

## Key Learnings for AI Training

### 1. Scroll-Driven Narratives
Use scroll position to progressively reveal story elements, creating engagement and pacing.

### 2. Data + Story Integration
Pair emotional testimonials with concrete impact metrics for credibility and connection.

### 3. Left-Aligned Consistency
Instead of alternating layouts, maintain consistent left alignment for predictable, accessible UX.

### 4. Background Imagery with Smart Overlays
Use gradient overlays (`from-white/80 via-white/50 to-white/20`) to:
- Show imagery for emotional context
- Ensure text readability
- Create depth and visual interest

### 5. Animation Timing Philosophy
- **Micro-interactions**: 300-500ms (instant feedback)
- **State changes**: 500-700ms (noticeable but smooth)
- **Entrances**: 800-900ms (dramatic, Apple-like)
- **Data visualization**: 2000ms (allows comprehension)

### 6. Mobile-First Responsive Design
Start with mobile constraints, enhance for larger screens:
```tsx
className="text-2xl md:text-3xl lg:text-4xl"
className="flex-col md:flex-row"
className="p-6 md:p-8"
```

### 7. Intersection Observer Pattern
Efficient viewport detection for triggering animations only when visible:
```tsx
useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        // Trigger animation
      }
    },
    { threshold: 0.5 }
  );
  // ... setup
}, []);
```

## Design Decisions Made

### Why 4 milestones instead of 5?
Merged "Arrival" and "Safety" into "Week One" to:
- Reduce cognitive load
- Create clearer progression
- Focus on transformation arc
- Maintain scroll pacing

### Why left-aligned instead of alternating?
Left alignment provides:
- Predictable reading pattern
- Better mobile experience
- Consistent visual anchor (timeline)
- No confusion about content hierarchy

### Why embedded stats instead of separate section?
Integrating stats into journey:
- Creates narrative cohesion
- Shows cause-and-effect relationship
- Reduces page length
- Maintains engagement throughout scroll

### Why these specific thresholds (5%, 35%, 60%, 85%)?
Spacing ensures:
- Early payoff (Week One at 5%)
- Even distribution of reveals
- Final milestone before scroll end
- Natural pacing for story arc

---

**Page**: /donor-impact
**Tech Stack**: React, TypeScript, Tailwind CSS
**Key Pattern**: Scroll-triggered storytelling with integrated metrics
**Animation Style**: Apple-inspired smooth transitions
**Last Updated**: November 2025

