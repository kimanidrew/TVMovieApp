export type CatalogItem = {
  id: string;
  title: string;
  thumbnail: string;
  description?: string;
  hlsManifestUrl?: string;
  videoUrl: string;
};

export type CatalogSection = {
  id: string;
  title: string;
  items: CatalogItem[];
};

type RemoteVideo = {
  id: string;
  title: string;
  description?: string;
  releaseYear?: number;
  durationSeconds?: number;
  hlsManifestUrl?: string;
  videoUrl: string;
  thumbnailUrl: string;
  videoKey?: string;
  introStart?: number;
  introEnd?: number;
  category?: string;
  isMovie?: boolean;
  createdAt?: string;
};

const POSTER_ITEMS: CatalogItem[] = [
  {
    id: 'poster-01',
    title: 'Poster 01',
    thumbnail: 'https://images.unsplash.com/photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-02',
    title: 'Poster 02',
    thumbnail: 'https://images.unsplash.com/photo-1511447333019-5d5e8acb2ee2?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-03',
    title: 'Poster 03',
    thumbnail: 'https://images.unsplash.com/photo-1517607609785-4f9da4f9e1f1?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-04',
    title: 'Poster 04',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-05',
    title: 'Poster 05',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-06',
    title: 'Poster 06',
    thumbnail: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-07',
    title: 'Poster 07',
    thumbnail: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-08',
    title: 'Poster 08',
    thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-09',
    title: 'Poster 09',
    thumbnail: 'https://images.unsplash.com/photo-1500534314209-a25873a3d40e?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-10',
    title: 'Poster 10',
    thumbnail: 'https://images.unsplash.com/photo-1517632298128-0c99a2b8df42?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-11',
    title: 'Poster 11',
    thumbnail: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-12',
    title: 'Poster 12',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-13',
    title: 'Poster 13',
    thumbnail: 'https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-14',
    title: 'Poster 14',
    thumbnail: 'https://images.unsplash.com/photo-1500534314209-a25873a3d40e?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-15',
    title: 'Poster 15',
    thumbnail: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-16',
    title: 'Poster 16',
    thumbnail: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-17',
    title: 'Poster 17',
    thumbnail: 'https://images.unsplash.com/photo-1521302080379-8b8b4c2c5c0d?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-18',
    title: 'Poster 18',
    thumbnail: 'https://images.unsplash.com/photo-1456303148031-5ea754ebc042?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-19',
    title: 'Poster 19',
    thumbnail: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
  {
    id: 'poster-20',
    title: 'Poster 20',
    thumbnail: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80',
    videoUrl: '',
  },
];

export const posterSections: CatalogSection[] = [
  {
    id: 'posters_gallery',
    title: 'Poster Gallery',
    items: POSTER_ITEMS.slice(0, 10),
  },
  {
    id: 'posters_wall',
    title: 'Poster Wall',
    items: POSTER_ITEMS.slice(10, 20),
  },
];

export async function getCatalog(): Promise<CatalogSection[]> {
  try {
    const response = await fetch(
      'https://movie-app-2j9g.vercel.app/api/videos/getAllVideos',
    );

    if (!response.ok) {
      throw new Error(`Failed to load videos: ${response.status}`);
    }

    const videos: RemoteVideo[] = await response.json();
    const sections = new Map<string, CatalogItem[]>();

    videos.forEach(video => {
      const category = video.category?.trim() || 'All Videos';
      const section = sections.get(category) ?? [];

      section.push({
        id: video.id,
        title: video.title,
        description: video.description,
        thumbnail: video.thumbnailUrl,
        hlsManifestUrl: video.hlsManifestUrl,
        videoUrl: video.videoUrl,
      });

      sections.set(category, section);
    });

    return Array.from(sections.entries()).map(([category, items]) => ({
      id: category.toLowerCase().replace(/\s+/g, '_'),
      title: category,
      items,
    }));
  } catch (error) {
    console.error('Catalog API Error, falling back to static posters:', error);
    return posterSections;
  }
}

/**
 * Extracts a high-quality candidate to display on your screen's Hero space.
 * Looks for videos with real streaming URLs first before falling back to mock posters.
 */
export function getHeroItem(sections: CatalogSection[]): CatalogItem | null {
  if (!sections || sections.length === 0) return POSTER_ITEMS[0] || null;
  
  // Find the first section with elements containing playable stream endpoints
  for (const section of sections) {
    const validHero = section.items.find(item => item.videoUrl || item.hlsManifestUrl);
    if (validHero) return validHero;
  }

  // Fallback to absolute first entry if no playable URLs match yet
  return sections[0].items[0] || null;
}