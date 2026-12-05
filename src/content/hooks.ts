import { internationalActivities } from "@/data/international";
import { awards } from "@/data/awards";
import { bookEditions, type BookEdition } from "@/data/books";
import { certifications } from "@/data/certifications";
import { conferences } from "@/data/conferences";
import { education } from "@/data/education";
import { leadershipRoles } from "@/data/leadership";
import { publicPosts } from "@/data/posts";
import { profile, profileSections } from "@/data/profile";
import { innovations, type Innovation } from "@/data/innovation";
import { patents, type Patent } from "@/data/patents";
import { projects } from "@/data/projects";
import { listedPublications, type ListedPublication } from "@/data/publications";
import { visionArticles, type VisionArticle } from "@/data/articles";
import { juryDocuments, juryTypeIds, type JuryDocument } from "@/data/jury";
import { missionDocuments, type MissionDocument } from "@/data/missions";
import { platformProjects, type PlatformProject } from "@/data/platforms";
import { keynoteTalks, type KeynoteTalk } from "@/data/keynotes";
import { mediaItems } from "@/data/videos";
import type {
  Award,
  Certification,
  Conference,
  Education,
  InternationalActivity,
  LeadershipRole,
  MediaItem,
  ProfileSection,
  PublicPost,
  ResearchProject,
  TextValue,
} from "@/types";
import { useCollection } from "./useCollection";

export type { Innovation, Patent };

export interface GalleryAlbum {
  id: string;
  title?: TextValue;
  description?: TextValue;
  caption?: TextValue;
  date?: string;
  images?: string[];
  image?: string;
}

export type GalleryPhoto = GalleryAlbum;

export type ProfileSectionEntry = ProfileSection & { title?: TextValue };

export const usePublications = () => useCollection<ListedPublication>("publications", listedPublications);
export const useBooks = () => useCollection<BookEdition>("books", bookEditions);
export const useProjects = () => useCollection<ResearchProject>("projects", projects);
export const usePatents = () => useCollection<Patent>("patents", patents);
export function useInnovation() {
  const fromCms = useCollection<Innovation>("innovation", innovations);
  const seedById = new Map(innovations.map((item) => [item.id, item]));
  const merged = fromCms.map((item) => {
    const seed = seedById.get(item.id);
    return {
      ...seed,
      ...item,
      href: item.href || seed?.href,
      image: item.image || seed?.image,
      video: item.video || seed?.video,
    };
  });
  const seen = new Set(merged.map((item) => item.id));
  const missing = innovations.filter((item) => !seen.has(item.id));
  const items = [...merged, ...missing];
  return items.length ? items : innovations;
}
export const useGallery = () => useCollection<GalleryAlbum>("gallery", []);
export const useVideos = () => useCollection<MediaItem>("videos", mediaItems);
export function useArticles() {
  const fromCms = useCollection<VisionArticle>("articles", visionArticles);
  const seen = new Set(fromCms.map((item) => item.id));
  const missing = visionArticles.filter((item) => !seen.has(item.id));
  return missing.length ? [...fromCms, ...missing] : fromCms;
}
export const useMissions = () => useCollection<MissionDocument>("missions", missionDocuments);
export const usePlatforms = () => useCollection<PlatformProject>("platforms", platformProjects);
export function useJury() {
  const fromCms = useCollection<JuryDocument>("jury", juryDocuments).filter((item) =>
    juryTypeIds.includes(item.type as (typeof juryTypeIds)[number]),
  );
  const seedById = new Map(juryDocuments.map((item) => [item.id, item]));
  const merged = fromCms.map((item) => {
    const seed = seedById.get(item.id);
    return {
      ...seed,
      ...item,
      photos: item.photos?.length ? item.photos : seed?.photos,
      file: item.file || seed?.file,
    };
  });
  const seen = new Set(merged.map((item) => item.id));
  const missing = juryDocuments.filter((item) => !seen.has(item.id));
  const items = [...merged, ...missing];
  return items.length ? items : juryDocuments;
}

export function useKeynotes() {
  const fromCms = useCollection<KeynoteTalk>("keynotes", keynoteTalks);
  const seedById = new Map(keynoteTalks.map((item) => [item.id, item]));
  const merged = fromCms.map((item) => {
    const seed = seedById.get(item.id);
    return {
      ...seed,
      ...item,
      photos: item.photos?.length ? item.photos : seed?.photos,
      invitation: item.invitation || seed?.invitation,
      presentation: item.presentation || seed?.presentation,
    };
  });
  const seen = new Set(merged.map((item) => item.id));
  const missing = keynoteTalks.filter((item) => !seen.has(item.id));
  const items = [...merged, ...missing];
  return items.length ? items : keynoteTalks;
}
export const usePosts = () => useCollection<PublicPost>("posts", publicPosts);
export const useAwards = () => useCollection<Award>("awards", awards);
export const useLeadership = () => useCollection<LeadershipRole>("leadership", leadershipRoles);
export const useCertifications = () => useCollection<Certification>("certifications", certifications);
export const useConferences = () => useCollection<Conference>("conferences", conferences);
export const useEducation = () => useCollection<Education>("education", education);
export const useInternational = () => useCollection<InternationalActivity>("international", internationalActivities);
export const useProfileSections = () => useCollection<ProfileSectionEntry>("profileSections", profileSections);

export function useProfile() {
  const [main] = useCollection<Partial<typeof profile>>("profile", []);
  if (!main) return profile;
  return {
    ...profile,
    introduction: main.introduction || profile.introduction,
    email: main.email || profile.email,
    phone: main.phone || profile.phone,
  };
}
