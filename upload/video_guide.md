**Video Guide, Activities**

*& Technical Implementation*

*Why We Fall Out of Love · Kyle Sy · PR3*

**Recommended Videos**

Three videos --- one per major chapter transition. Each is timed with a
specific clip so you don\'t play more than needed.

**Video 1 --- Helen Fisher: The Brain in Love**

**Chapter 1 · After Biological Framework · TED Talk 2008**

YouTube: search \"Helen Fisher brain in love TED\" --- first result, TED
official channel. Runtime: 15:36.

> **Play: 0:00 -- 3:30** Fisher explains the fMRI scans, VTA, and the
> cocaine comparison --- exactly what your Biological Framework
> describes. Stop before she pivots to rejection.

**Video 2 --- Esther Perel: The Secret to Desire in a Long-Term
Relationship**

**Chapter 2 / Theoretical Framework · After Relational Framework · TED
Talk 2013**

YouTube: search \"Esther Perel secret to desire TED\" --- TED official
channel. Over 1 million views in its first month. Runtime: 19:07.

> **Play: 1:45 -- 4:00** Perel introduces the security vs. desire
> paradox and says the exact quote already in your paper: *\"love enjoys
> knowing everything about you; desire needs mystery.\"*

**Video 3 --- Gottman Institute: The Four Horsemen**

**Chapter 2 · After listing the Four Horsemen · Official YouTube
Channel**

YouTube: search \"Gottman Institute four horsemen contempt\" ---
Official channel \@GottmanInstitute. Use the contempt-specific clip,
under 3 minutes.

> **Play: Full clip, \~2--3 min** Contempt is your corrected #1
> horseman. Seeing a real couple demonstrate it in 60 seconds is more
> memorable than any definition.

**Audience Activities**

Three questions --- **1 minute each, 3 minutes total.** No setup, no
materials, no writing. Ask from the stage and move on.

**ACTIVITY 1 The Honesty Check** · ⏱ 1 minute

> **Placement:**
>
> *After Chapter 1 --- immediately after the Central Question slide.*
>
> **Ask:**
>
> \"Think of a couple you know --- friends, family, anyone. Are they
> still as in love as when they started? You don\'t have to answer out
> loud. Just think about it.\"
>
> **Then:**
>
> *Pause 10 seconds, then say: \"That\'s exactly what this research is
> trying to explain.\" Continue.*

**ACTIVITY 2 Name the Horseman** · ⏱ 1 minute

> **Placement:**
>
> *After the Four Horsemen in Chapter 2 --- right after you name
> contempt as #1.*
>
> **Ask:**
>
> \"Out of the four --- criticism, contempt, defensiveness, stonewalling
> --- which one do you think you\'re most guilty of? Just be honest with
> yourself.\"
>
> **Then:**
>
> *No one has to answer aloud. The silence does the work. Give it 20
> seconds, then move on.*

**ACTIVITY 3 Pick Your Prescription** · ⏱ 1 minute

> **Placement:**
>
> *After Chapter 5 Recommendations --- your final slide.*
>
> **Ask:**
>
> \"If you could text one of these six recommendations to someone in
> your life right now --- who comes to mind, and which one would you
> send?\"
>
> **Then:**
>
> *Take 2--3 quick answers from the audience. Close with: \"You all
> picked something different. That\'s the point --- passion doesn\'t
> come back the same way for everyone.\"*

**Technical Implementation**

This section covers how to implement the video embeds and activity
slides as production-grade React components using shadcn/ui, Tailwind
CSS, and TypeScript --- built to the same standard as hero sections.

**Project Setup**

**1. Initialize shadcn project**

> npx create-next-app@latest research-presentation \--typescript
> \--tailwind
>
> cd research-presentation
>
> npx shadcn@latest init

When prompted: select Default style, Zinc base color, and CSS variables
for theming.

**2. Install required dependencies**

> npm install lucide-react
>
> npm install clsx tailwind-merge
>
> npx shadcn@latest add card badge

**3. Folder structure**

> /components
>
> /ui
>
> video-thumbnail-player.tsx ← shadcn component slot
>
> activity-slide.tsx ← activity question component
>
> /sections
>
> VideoSection.tsx ← page-level section wrapper
>
> ActivitySection.tsx ← page-level section wrapper
>
> /lib
>
> utils.ts ← cn() helper
>
> **Why /components/ui matters:** shadcn resolves all component imports
> from @/components/ui by convention. If you place components elsewhere,
> the @/ alias path will break and you\'ll get module-not-found errors
> at build time.

**Video Embed Component**

**File: /components/ui/video-thumbnail-player.tsx**

A thumbnail-first video player that opens a full-screen modal iframe on
click. Built with forwardRef for composability, Escape key handling, and
scroll-lock. Accepts any YouTube embed URL.

**Component code**

> import \* as React from \"react\";
>
> import { cn } from \"@/lib/utils\";
>
> import { Play, X } from \"lucide-react\";
>
> interface VideoPlayerProps extends
> React.HTMLAttributes\<HTMLDivElement\> {
>
> thumbnailUrl: string;
>
> videoUrl: string; // YouTube embed URL:
> youtube.com/embed/VIDEO_ID?autoplay=1
>
> title: string;
>
> description?: string;
>
> aspectRatio?: \"16/9\" \| \"4/3\" \| \"1/1\";
>
> }
>
> const VideoPlayer = React.forwardRef\<HTMLDivElement,
> VideoPlayerProps\>(
>
> ({ className, thumbnailUrl, videoUrl, title,
>
> description, aspectRatio = \"16/9\", \...props }, ref) =\> {
>
> const \[isModalOpen, setIsModalOpen\] = React.useState(false);
>
> React.useEffect(() =\> {
>
> const handleEsc = (e: KeyboardEvent) =\> {
>
> if (e.key === \"Escape\") setIsModalOpen(false);
>
> };
>
> window.addEventListener(\"keydown\", handleEsc);
>
> return () =\> window.removeEventListener(\"keydown\", handleEsc);
>
> }, \[\]);
>
> React.useEffect(() =\> {
>
> document.body.style.overflow = isModalOpen ? \"hidden\" : \"auto\";
>
> }, \[isModalOpen\]);
>
> return (
>
> \<\>
>
> \<div
>
> ref={ref}
>
> className={cn(
>
> \"group relative cursor-pointer overflow-hidden rounded-lg
> shadow-lg\",
>
> \"focus-visible:outline-none focus-visible:ring-2
> focus-visible:ring-ring\",
>
> className
>
> )}
>
> style={{ aspectRatio }}
>
> onClick={() =\> setIsModalOpen(true)}
>
> tabIndex={0}
>
> aria-label={\`Play video: \${title}\`}
>
> {\...props}
>
> \>
>
> \<img src={thumbnailUrl} alt={\`Thumbnail for \${title}\`}
>
> className=\"h-full w-full object-cover transition-transform
>
> duration-300 group-hover:scale-105\" /\>
>
> \<div className=\"absolute inset-0 bg-gradient-to-t
>
> from-black/60 to-transparent\" /\>
>
> \<div className=\"absolute inset-0 flex items-center
> justify-center\"\>
>
> \<div className=\"flex h-16 w-16 items-center justify-center
> rounded-full
>
> bg-white/20 backdrop-blur-sm transition-all duration-300
>
> group-hover:scale-110 group-hover:bg-white/30\"\>
>
> \<Play className=\"h-8 w-8 fill-white text-white\" /\>
>
> \</div\>
>
> \</div\>
>
> \<div className=\"absolute bottom-0 left-0 p-6\"\>
>
> \<h3 className=\"text-2xl font-bold text-white\"\>{title}\</h3\>
>
> {description && (
>
> \<p className=\"mt-1 text-sm text-white/80\"\>{description}\</p\>
>
> )}
>
> \</div\>
>
> \</div\>
>
> {isModalOpen && (
>
> \<div className=\"fixed inset-0 z-50 flex animate-in fade-in-0
>
> items-center justify-center bg-black/80 backdrop-blur-sm\"
>
> aria-modal=\"true\" role=\"dialog\"\>
>
> \<button
>
> onClick={() =\> setIsModalOpen(false)}
>
> className=\"absolute right-4 top-4 z-50 rounded-full bg-white/10
>
> p-2 text-white transition-colors hover:bg-white/20\"
>
> aria-label=\"Close video player\"\>
>
> \<X className=\"h-6 w-6\" /\>
>
> \</button\>
>
> \<div className=\"w-full max-w-4xl aspect-video p-4\"\>
>
> \<iframe src={videoUrl} title={title} frameBorder=\"0\"
>
> allow=\"accelerometer; autoplay; clipboard-write;
>
> encrypted-media; gyroscope; picture-in-picture\"
>
> allowFullScreen
>
> className=\"h-full w-full rounded-lg\" /\>
>
> \</div\>
>
> \</div\>
>
> )}
>
> \</\>
>
> );
>
> }
>
> );
>
> VideoPlayer.displayName = \"VideoPlayer\";
>
> export { VideoPlayer };

**Usage --- VideoSection.tsx**

Each video gets its own card. Use the YouTube embed URL format below ---
autoplay=1 triggers when the modal opens.

> import { VideoPlayer } from
> \"@/components/ui/video-thumbnail-player\";
>
> const videos = \[
>
> {
>
> title: \"Helen Fisher: The Brain in Love\",
>
> description: \"TED 2008 · Play 0:00--3:30\",
>
> thumbnail: \"https://images.unsplash.com/photo-1559757175-7cb97c8f6f96
>
> ?w=800&auto=format\",
>
> // Replace VIDEO_ID with the actual YouTube video ID
>
> url:
> \"https://www.youtube.com/embed/VIDEO_ID?autoplay=1&start=0&end=210\",
>
> },
>
> {
>
> title: \"Esther Perel: The Secret to Desire\",
>
> description: \"TED 2013 · Play 1:45--4:00\",
>
> thumbnail:
> \"https://images.unsplash.com/photo-1516585427167-9f4af9627e6c
>
> ?w=800&auto=format\",
>
> url:
> \"https://www.youtube.com/embed/VIDEO_ID?autoplay=1&start=105&end=240\",
>
> },
>
> {
>
> title: \"Gottman Institute: The Four Horsemen\",
>
> description: \"Official Channel · Contempt clip · \~2 min\",
>
> thumbnail:
> \"https://images.unsplash.com/photo-1529156069898-49953e39b3ac
>
> ?w=800&auto=format\",
>
> url: \"https://www.youtube.com/embed/VIDEO_ID?autoplay=1\",
>
> },
>
> \];
>
> export default function VideoSection() {
>
> return (
>
> \<section className=\"relative bg-stone-950 py-24 px-6\"\>
>
> {/\* Hero-style section header \*/}
>
> \<div className=\"mx-auto max-w-5xl\"\>
>
> \<p className=\"text-xs font-bold uppercase tracking-\[0.25em\]
> text-red-800\"\>
>
> Research Support
>
> \</p\>
>
> \<h2 className=\"mt-2 font-serif text-5xl font-bold text-stone-100\"\>
>
> Watch the Experts
>
> \</h2\>
>
> \<p className=\"mt-4 text-stone-400 max-w-xl\"\>
>
> These clips are embedded at three points in the presentation.
>
> Click any thumbnail to play inline.
>
> \</p\>
>
> {/\* 3-column grid --- collapses to 1 on mobile \*/}
>
> \<div className=\"mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2
> lg:grid-cols-3\"\>
>
> {videos.map((v) =\> (
>
> \<VideoPlayer
>
> key={v.title}
>
> thumbnailUrl={v.thumbnail}
>
> videoUrl={v.url}
>
> title={v.title}
>
> description={v.description}
>
> className=\"rounded-2xl\"
>
> /\>
>
> ))}
>
> \</div\>
>
> \</div\>
>
> \</section\>
>
> );
>
> }
>
> **YouTube URL tip:** Use ?start=105&end=240 query params to set exact
> clip boundaries in seconds. autoplay=1 fires when the iframe mounts
> inside the modal.

**Activity Slide Component**

**File: /components/ui/activity-slide.tsx**

Each activity question is a full-bleed hero section --- dark overlay,
centered type, animated entrance. Designed to interrupt the slide deck
with presence, the same way a chapter title card does.

**Component code**

> import { cn } from \"@/lib/utils\";
>
> import { MessageCircle } from \"lucide-react\";
>
> interface ActivitySlideProps {
>
> number: number;
>
> question: string;
>
> followUp?: string;
>
> timing?: string;
>
> className?: string;
>
> }
>
> export function ActivitySlide({
>
> number, question, followUp, timing, className
>
> }: ActivitySlideProps) {
>
> return (
>
> \<section
>
> className={cn(
>
> \"relative flex min-h-screen flex-col items-center justify-center\",
>
> \"bg-stone-950 px-6 py-24 text-center\",
>
> className
>
> )}
>
> \>
>
> {/\* Background texture --- subtle noise grain \*/}
>
> \<div className=\"pointer-events-none absolute inset-0
> opacity-\[0.03\]
>
> bg-\[url(\'data:image/svg+xml,\...\')\] bg-repeat\" /\>
>
> {/\* Activity number badge \*/}
>
> \<div className=\"flex items-center gap-2 mb-8\"\>
>
> \<MessageCircle className=\"h-5 w-5 text-red-800\" /\>
>
> \<span className=\"text-xs font-bold uppercase tracking-\[0.3em\]
> text-red-800\"\>
>
> Activity {number}
>
> \</span\>
>
> {timing && (
>
> \<span className=\"ml-3 rounded-full border border-stone-700
>
> px-3 py-0.5 text-xs text-stone-500\"\>
>
> ⏱ {timing}
>
> \</span\>
>
> )}
>
> \</div\>
>
> {/\* Question --- hero headline scale \*/}
>
> \<h2 className=\"max-w-3xl font-serif text-4xl font-bold leading-tight
>
> text-stone-100 sm:text-5xl lg:text-6xl\"\>
>
> \<span className=\"text-stone-500\"\>&ldquo;\</span\>
>
> {question}
>
> \<span className=\"text-stone-500\"\>&rdquo;\</span\>
>
> \</h2\>
>
> {/\* Follow-up instruction \*/}
>
> {followUp && (
>
> \<p className=\"mt-8 max-w-xl text-lg italic text-stone-500\"\>
>
> {followUp}
>
> \</p\>
>
> )}
>
> {/\* Bottom rule --- visual anchor \*/}
>
> \<div className=\"absolute bottom-12 h-px w-16 bg-red-900/60\" /\>
>
> \</section\>
>
> );
>
> }

**Usage --- ActivitySection.tsx**

> import { ActivitySlide } from \"@/components/ui/activity-slide\";
>
> const activities = \[
>
> {
>
> number: 1,
>
> question: \"Think of a couple you know. Are they still as in love as
> when they started?\",
>
> followUp: \"You don\'t have to answer out loud. Just think about
> it.\",
>
> timing: \"1 min\",
>
> },
>
> {
>
> number: 2,
>
> question: \"Out of the four horsemen, which one do you think you\'re
> most guilty of?\",
>
> followUp: \"No one has to answer. The silence does the work.\",
>
> timing: \"1 min\",
>
> },
>
> {
>
> number: 3,
>
> question: \"Which recommendation would you text to someone you care
> about right now?\",
>
> followUp: \"Take 2--3 quick answers, then close.\",
>
> timing: \"1 min\",
>
> },
>
> \];
>
> export default function ActivitySection() {
>
> return (
>
> \<\>
>
> {activities.map((a) =\> (
>
> \<ActivitySlide key={a.number} {\...a} /\>
>
> ))}
>
> \</\>
>
> );
>
> }
>
> **Design rationale:** The min-h-screen forces a full viewport height
> break --- identical to how a chapter title hero interrupts a long-form
> page. The question text is scaled to 6xl on desktop (96px) so it reads
> from the back of a room.

**Page Assembly --- app/page.tsx**

Wire everything together in the root page. Each section maps to a
chapter in your research:

> import VideoSection from \"@/components/sections/VideoSection\";
>
> import ActivitySection from \"@/components/sections/ActivitySection\";
>
> export default function ResearchPresentation() {
>
> return (
>
> \<main className=\"bg-stone-950 text-stone-100\"\>
>
> {/\* Chapter 1 → Activity 1 → Video 1 \*/}
>
> \<ActivitySlide number={1} question=\"Think of a couple you know\...\"
>
> followUp=\"Just think about it.\" timing=\"1 min\" /\>
>
> \<VideoPlayer title=\"Helen Fisher\" videoUrl=\"\...\"
> thumbnailUrl=\"\...\" /\>
>
> {/\* Chapter 2 → Video 3 → Activity 2 \*/}
>
> \<VideoPlayer title=\"Gottman: Four Horsemen\" videoUrl=\"\...\"
> thumbnailUrl=\"\...\" /\>
>
> \<ActivitySlide number={2} question=\"Which horseman are you most
> guilty of?\"
>
> followUp=\"The silence does the work.\" timing=\"1 min\" /\>
>
> {/\* Chapter 2 cont. → Video 2 \*/}
>
> \<VideoPlayer title=\"Esther Perel\" videoUrl=\"\...\"
> thumbnailUrl=\"\...\" /\>
>
> {/\* Chapter 5 → Activity 3 \*/}
>
> \<ActivitySlide number={3} question=\"Which recommendation would you
> text someone?\"
>
> followUp=\"Take 2--3 answers, then close.\" timing=\"1 min\" /\>
>
> \</main\>
>
> );
>
> }
