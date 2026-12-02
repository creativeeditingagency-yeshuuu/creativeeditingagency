import strategy from "@/assets/strategy.jpg.asset.json";
import editing from "@/assets/editing.jpg.asset.json";
import preparation from "@/assets/preparation.jpg.asset.json";
import publishing from "@/assets/publishing.jpg.asset.json";
import management from "@/assets/management.jpg.asset.json";
import creators from "@/assets/creators.jpg.asset.json";
import business from "@/assets/business.jpg.asset.json";
import brands from "@/assets/brands.jpg.asset.json";
import influencers from "@/assets/influencers.jpg.asset.json";

export const EMAIL = "creativeeditingagency@gmail.com";
export const INSTAGRAM_HANDLE = "@creativeeditingagency";
export const INSTAGRAM_URL = "https://www.instagram.com/creativeeditingagency/";

export const NAV = [
  { id: "home", label: "Home" },
  { id: "what-we-do", label: "What We Do" },
  { id: "who-we-help", label: "Who We Help" },
  { id: "why-choose-us", label: "Why Choose Us" },
  { id: "our-process", label: "Our Process" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
  { id: "our-work", label: "Our Work" },
] as const;

export const SERVICES_CONTENT = [
  { no: "01", title: "Content Strategy", img: strategy.url, alt: "Content planning moodboard and calendar on a cream desk",
    focus: "Deciding what content to create, and why.",
    text: "We understand your brand, research your niche and audience, and develop creative content ideas aligned with your goals.",
    items: ["Niche and audience understanding", "Creative content ideas", "Content direction", "Content planning", "Suggestions for relevant social media content"] },
  { no: "02", title: "Video Editing", img: editing.url, alt: "Video editing timeline on a laptop screen",
    focus: "You provide the footage — we don't offer filming or shooting.",
    text: "We transform your existing footage into engaging short-form videos and Reels through professional editing and storytelling.",
    items: ["Editing of client-provided footage", "Short-form video editing", "Reels editing", "Pacing and storytelling improvements", "Text and captions where required", "Exported social media-ready videos"] },
  { no: "03", title: "Content Preparation", img: preparation.url, alt: "Social media post previews arranged on devices",
    focus: "Getting finished content ready to publish.",
    text: "We prepare finished content for publishing with the supporting details needed for a consistent social media presence.",
    items: ["Formatting for the intended platform", "Captions and post descriptions where agreed", "Cover or thumbnail preparation where applicable", "Content organization", "Publishing-ready content files", "Scheduling preparation where applicable"] },
  { no: "04", title: "Content Publishing", img: publishing.url, alt: "Social media scheduling calendar on a phone",
    focus: "Only client-approved content, through authorized account access.",
    text: "We help maintain a consistent publishing schedule and publish approved content through authorized social media account access.",
    items: ["Publishing schedule coordination", "Content posting", "Consistent posting workflow", "Publishing coordination", "Basic publishing status updates"] },
  { no: "05", title: "Complete Content Management", img: management.url, alt: "Organized workspace with content plan, edit timeline and post grid",
    focus: "Services 01–04 combined into one workflow.",
    text: "From creative content ideas to editing, preparation and publishing, we manage the content workflow to help your brand maintain a consistent online presence.",
    items: ["Content strategy", "Creative content ideas", "Video editing using client-provided footage", "Content preparation", "Publishing coordination", "Consistent content management", "Organic growth-focused content approach"] },
];

export const AUDIENCES = [
  { no: "01", title: "Content Creators", img: creators.url, alt: "Creator desk with a phone showing a profile feed and an ideas notebook",
    text: "Build a consistent content presence and strengthen your personal brand with creative ideas and engaging video edits." },
  { no: "02", title: "Small Businesses", img: business.url, alt: "Small shop counter with handmade products",
    text: "Showcase your products and services through engaging social media content and consistent publishing." },
  { no: "03", title: "Growing Brands", img: brands.url, alt: "Brand studio table with packaging and colour swatches",
    text: "Develop a stronger online presence through creative content and structured publishing." },
  { no: "04", title: "Influencers", img: influencers.url, alt: "Lifestyle vanity with a phone showing a Reels feed",
    text: "Maintain an engaging content presence with strategic ideas, professional editing and consistent content." },
];

export const REASONS = [
  { no: "01", title: "Strategy Before Editing", text: "We understand the brand, audience and goals before creating content." },
  { no: "02", title: "Storytelling That Connects", text: "We turn creative ideas into engaging visual stories that communicate clearly." },
  { no: "03", title: "Quality-Driven Execution", text: "We focus on professional editing, attention to detail and consistency." },
  { no: "04", title: "Consistent Content Approach", text: "We help brands maintain a structured and consistent content presence." },
];

export const STEPS = [
  { no: "01", title: "Understand the Brand", text: "Understand the client's niche, audience, brand identity and objectives." },
  { no: "02", title: "Plan Content Ideas", text: "Research and develop creative content ideas aligned with the client's goals." },
  { no: "03", title: "Edit and Prepare Content", text: "Edit client-provided footage and prepare the content for social media publishing." },
  { no: "04", title: "Publish and Improve", text: "Publish approved content through an authorized workflow and focus on improving content quality, consistency and audience engagement." },
];

export const FAQS = [
  ["What services does Creative Editing Agency provide?", "We provide content strategy, creative content ideas, video editing, content preparation, content publishing and complete content management."],
  ["Do you provide video shooting services?", "No. We work with footage provided by clients and turn it into engaging social media content."],
  ["What type of videos do you edit?", "We focus on short-form social media content, including Reels and other suitable social media videos."],
  ["Do you provide content ideas?", "Yes. We research your niche and audience to develop creative content ideas suited to your brand."],
  ["Do you publish content on social media?", "Yes. Content publishing can be included with the appropriate service, subject to client approval and authorized account access."],
  ["What is Complete Content Management?", "It combines content strategy, content ideas, video editing, content preparation and publishing coordination into one content workflow."],
  ["Can you guarantee organic views or followers?", "No. We focus on content quality, consistency and audience engagement. Organic performance depends on several factors, so specific results cannot be guaranteed."],
  ["How can I start a project?", "Use the Book a Project form on our website, or contact us through our official email or Instagram profile."],
] as const;

/** Add only genuine, client-approved testimonials. The section stays hidden while empty. */
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];

/** Add real portfolio projects here. An elegant empty state shows while empty. */
export const PROJECTS: { title: string; description: string; thumbnail: string; link?: string }[] = [];
