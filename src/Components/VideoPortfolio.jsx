import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Video } from 'lucide-react';
import api from '../admin/api';
import { useSite } from '../site/SiteContext';

const CATEGORIES = [
  'Ads',
  'Remotion',
  'Talking Head',
  '2D Animation',
  '3D Animation',
];

const VideoPortfolio = () => {
  const { slug } = useSite();
  const [videos, setVideos] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.videos
      .list({ limit: 100, sort: 'order' })
      .then(({ items }) => {
        if (active) setVideos(Array.isArray(items) ? items : []);
      })
      .catch(err => {
        if (active) setError(err.message || 'Unable to load videos right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const visibleVideos =
    filter === 'All' ? videos : videos.filter(video => video.category === filter);

  return (
    <section className="py-24 bg-[--bg-main] text-[--text-body]" id="videos">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-cyan-400 font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
            Selected work
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[--text-heading]">
            Video <span className="text-cyan-400">Portfolio</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-5 text-[--text-muted]">
            A collection of video projects across animation, ads, and creative storytelling.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 sm:gap-3 mb-10 flex-wrap">
          {['All', ...CATEGORIES].map(category => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`px-4 sm:px-5 py-2 rounded-full border text-xs sm:text-sm transition ${
                filter === category
                  ? 'bg-cyan-400 border-cyan-400 text-[--bg-main] font-semibold'
                  : 'border-[--border-glass] text-[--text-muted] hover:bg-white/5'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="text-center text-red-400 py-8">
            {error}
          </p>
        )}

        {!error && !loading && visibleVideos.length === 0 && (
          <div className="text-center py-16 px-6 rounded-2xl border border-[--border-glass] bg-[--bg-surface]">
            <Video size={32} className="mx-auto text-cyan-400 mb-4" />
            <p className="text-[--text-muted]">
              {videos.length ? 'No videos in this category yet.' : 'New video projects are coming soon.'}
            </p>
          </div>
        )}

        {loading && (
          <p className="text-center text-[--text-muted] py-12">Loading videos...</p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visibleVideos.map((video, index) => {
            const socialLinks = Array.isArray(video.socialLinks)
              ? video.socialLinks.filter(Boolean)
              : [];
            const links = [
              video.videoUrl && { href: video.videoUrl, label: 'Watch video', primary: true },
              video.googleDriveUrl && { href: video.googleDriveUrl, label: 'Google Drive' },
              ...socialLinks.map((href, linkIndex) => ({
                href,
                label: `Social link ${linkIndex + 1}`,
              })),
            ].filter(Boolean);

            return (
              <motion.article
                key={video.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.32) }}
                whileHover={{ y: -5 }}
                className="overflow-hidden rounded-2xl border border-[--border-glass] bg-[--bg-surface] shadow-xl"
              >
                <div className="relative aspect-video overflow-hidden bg-white/5">
                  {video.thumbnail?.url ? (
                    <img
                      src={video.thumbnail.url}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-cyan-400/60">
                      <Video size={42} />
                    </div>
                  )}
                  {video.videoUrl && (
                    <a
                      href={video.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Watch ${video.title}`}
                      className="absolute inset-0 flex items-center justify-center bg-black/20 text-white transition hover:bg-black/40"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-lg">
                        <Play size={22} fill="currentColor" />
                      </span>
                    </a>
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    {video.category}
                  </span>
                  <h3 className="mt-2 text-lg sm:text-xl font-bold text-[--text-heading]">
                    {video.title}
                  </h3>
                  {video.description && (
                    <p className="mt-3 text-sm leading-relaxed text-[--text-muted]">
                      {video.description}
                    </p>
                  )}
                  {links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {links.map((link, linkIndex) => (
                        <a
                          key={`${link.href}-${linkIndex}`}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                            link.primary
                              ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20'
                              : 'border-[--border-glass] text-[--text-muted] hover:text-cyan-300'
                          }`}
                        >
                          {link.label}
                          <ExternalLink size={13} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VideoPortfolio;
