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

export async function getCatalog(): Promise<CatalogSection[]> {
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
}
