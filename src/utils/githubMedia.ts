export const GITHUB_MEDIA_REPO = {
  owner: 'kayrugold',
  repo: 'the-daily-absurd',
  mainBranch: 'main',
  mediaBranch: 'media',
  aistudioPath: 'public/assets/aistudio',
} as const;

export const MEDIA_FILES = {
  compliancePoster: 'Gemini_Generated_Image_o6oe4uo6oe4uo6oe_d135ab0a.jpeg',
  complianceVideo: 'gemini_generated_video_cd422f4e_62bfb5e0.mp4',
  emergencySpreadImage: 'file_0000000016cc81f5b87746fabd26441d_7a669ea4.png',
  emergencySpreadVideo: 'gemini_generated_video_46f73a7c_6f50d145.mp4',
} as const;

/**
 * Builds an ordered fallback chain so images and videos load directly from
 * GitHub's jsDelivr CDN (which serves proper video/mp4 & image MIME types
 * with byte-range streaming) and gracefully fall back to the local path or
 * dedicated `media` branch without breaking.
 */
export function resolveMediaSources(assetPathOrFilename: string): string[] {
  if (/^https?:\/\//i.test(assetPathOrFilename)) {
    return [assetPathOrFilename];
  }

  const filename = assetPathOrFilename.replace(/^\/?assets\/aistudio\//, '');
  const { owner, repo, mainBranch, mediaBranch, aistudioPath } = GITHUB_MEDIA_REPO;

  return [
    `/assets/aistudio/${filename}`,
    `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${mainBranch}/${aistudioPath}/${filename}`,
    `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${mediaBranch}/${filename}`,
    `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${mediaBranch}/${aistudioPath}/${filename}`,
  ];
}

export function buildGitHubCdnUrl(branch: string, repoPath: string): string {
  const cleanPath = repoPath.replace(/^\/+/, '');
  return `https://cdn.jsdelivr.net/gh/${GITHUB_MEDIA_REPO.owner}/${GITHUB_MEDIA_REPO.repo}@${branch}/${cleanPath}`;
}

export interface GitHubVaultAsset {
  name: string;
  title: string;
  path: string;
  url: string;
  kind: 'image' | 'video';
}

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov)$/i;

function formatAssetTitle(filename: string): string {
  const stem = filename.replace(/\.[^.]+$/, '');
  return stem
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Reads optional user-uploaded cartoons from the dedicated `media` branch
 * on GitHub so assets uploaded directly on GitHub are never overwritten by
 * AI Studio exports to `main`.
 */
export async function fetchGitHubMediaBranchAssets(): Promise<GitHubVaultAsset[]> {
  const { owner, repo, mediaBranch } = GITHUB_MEDIA_REPO;
  const endpoint = `https://api.github.com/repos/${owner}/${repo}/contents?ref=${encodeURIComponent(
    mediaBranch,
  )}`;

  try {
    const res = await fetch(endpoint, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return [];
    const items = (await res.json()) as Array<{
      name: string;
      path: string;
      type: string;
    }>;
    if (!Array.isArray(items)) return [];

    return items
      .filter((item) => item.type === 'file' && !item.name.startsWith('Screenshot_'))
      .flatMap((item): GitHubVaultAsset[] => {
        if (IMAGE_EXT_RE.test(item.name)) {
          return [
            {
              name: item.name,
              title: formatAssetTitle(item.name),
              path: item.path,
              url: buildGitHubCdnUrl(mediaBranch, item.path),
              kind: 'image',
            },
          ];
        }
        if (VIDEO_EXT_RE.test(item.name)) {
          return [
            {
              name: item.name,
              title: formatAssetTitle(item.name),
              path: item.path,
              url: buildGitHubCdnUrl(mediaBranch, item.path),
              kind: 'video',
            },
          ];
        }
        return [];
      });
  } catch {
    return [];
  }
}
