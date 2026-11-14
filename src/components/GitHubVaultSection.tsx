import { ExternalLink, Film, Image as ImageIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GITHUB_MEDIA_REPO,
  GitHubVaultAsset,
  MEDIA_FILES,
  fetchGitHubMediaBranchAssets,
} from '../utils/githubMedia';

const KNOWN_FILENAMES = new Set<string>(Object.values(MEDIA_FILES));

export function GitHubVaultSection() {
  const [assets, setAssets] = useState<GitHubVaultAsset[]>([]);
  const [activeAsset, setActiveAsset] = useState<GitHubVaultAsset | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchGitHubMediaBranchAssets().then((items) => {
      if (cancelled) return;
      setAssets(items.filter((item) => !KNOWN_FILENAMES.has(item.name)));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (assets.length === 0) {
    return null;
  }

  return (
    <section
      className="mt-12"
      id="github-vault"
      aria-labelledby="github-vault-heading"
    >
      <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="flex-1">
          <h2
            id="github-vault-heading"
            className="flex items-center gap-4 font-serif text-[26px] sm:text-[32px] font-black tracking-[-0.04em] uppercase after:content-[''] after:h-[3px] after:bg-[#251a20] after:flex-1"
          >
            From the Cartoon Vault
          </h2>
          <p className="font-sans text-xs text-[#5c4a40] mt-1 mb-0">
            Loaded live from{' '}
            <code className="font-bold text-[#251a20]">
              {GITHUB_MEDIA_REPO.owner}/{GITHUB_MEDIA_REPO.repo}@{GITHUB_MEDIA_REPO.mediaBranch}
            </code>{' '}
            on GitHub.
          </p>
        </div>
        <a
          href={`https://github.com/${GITHUB_MEDIA_REPO.owner}/${GITHUB_MEDIA_REPO.repo}/tree/${GITHUB_MEDIA_REPO.mediaBranch}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-sans text-[11px] font-black uppercase tracking-wider text-[#253c5b] hover:text-[#bf302e]"
        >
          Manage on GitHub
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[17px]">
        {assets.map((asset) => (
          <article
            key={asset.path}
            className="bg-[#fff1d6] border-[3px] border-[#251a20] shadow-[5px_6px_0_#24131c] overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveAsset(asset)}
              className="aspect-video w-full bg-[#1d171a] border-b-[3px] border-[#251a20] overflow-hidden cursor-pointer block"
            >
              {asset.kind === 'video' ? (
                <video
                  src={asset.url}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={asset.url}
                  alt={asset.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
            </button>

            <div className="p-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1 font-sans text-[10px] font-black uppercase tracking-[0.14em] text-[#bf302e]">
                  {asset.kind === 'video' ? (
                    <Film className="w-3 h-3" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="w-3 h-3" aria-hidden="true" />
                  )}
                  GitHub Media
                </div>
                <h3 className="font-serif text-lg font-black leading-tight text-[#251a20] truncate mt-0.5">
                  {asset.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveAsset(asset)}
                className="bg-[#f6ba36] hover:bg-[#ffe15f] border-2 border-[#251a20] px-3 py-1.5 font-sans text-[11px] font-black uppercase tracking-wider shrink-0"
              >
                Inspect
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeAsset && (
        <div
          className="fixed inset-0 z-50 bg-[#17121b]/88 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveAsset(null);
          }}
        >
          <div className="w-full max-w-[900px] bg-[#151e32] text-[#fff8e6] border-[5px] border-[#f7d27d] shadow-[12px_12px_0_#05040a] overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b-2 border-[#f7d27d] px-4 py-3 font-sans text-xs font-black uppercase tracking-wider">
              <span className="truncate">{activeAsset.title}</span>
              <button
                type="button"
                onClick={() => setActiveAsset(null)}
                className="inline-flex items-center gap-1 bg-[#eeb941] text-[#15121a] border-2 border-[#15121a] px-3 py-1.5 font-sans text-xs font-black uppercase"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                Close
              </button>
            </div>
            <div className="bg-[#1a1417] max-h-[82vh] flex items-center justify-center">
              {activeAsset.kind === 'video' ? (
                <video
                  src={activeAsset.url}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[80vh] object-contain"
                />
              ) : (
                <img
                  src={activeAsset.url}
                  alt={activeAsset.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[80vh] object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
