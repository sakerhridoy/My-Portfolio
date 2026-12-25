import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaTimes } from 'react-icons/fa';
import api from '../admin/api';
import { useSite } from '../site/SiteContext';

const FALLBACK_BLOG = [
  {
    id: 1,
    title: 'How I Build Modern React Websites',
    category: 'React',
    date: 'Jan 2025',
    content:
      'In this article, I break down the steps and architecture behind creating a clean, scalable, and animated React portfolio website. Includes Framer Motion, optimized components, reusable UI, and best practices.',
  },
  {
    id: 2,
    title: 'Frontend Design Principles for Developers',
    category: 'UI/UX',
    date: 'Dec 2024',
    content:
      'Learn essential design rules as a developer: spacing, color theory, typography, contrast, layout structure, and how to avoid common UI mistakes.',
  },
  {
    id: 3,
    title: 'Why Tailwind CSS Makes You a Faster Developer',
    category: 'Tailwind',
    date: 'Nov 2024',
    content:
      'Tailwind CSS allows developers to build professional, responsive, modern layouts without writing custom CSS. Here’s how I use it in my workflow.',
  },
];

const formatDate = value => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const toCard = (post, index) => {
  const fallback = FALLBACK_BLOG[index % FALLBACK_BLOG.length];
  return {
    ...post,
    img: post.coverImage?.url || '',
    date: post.publishedAt ? formatDate(post.publishedAt) || fallback.date : post.date,
  };
};

const Blog = () => {
  const { slug, identity } = useSite();
  const [posts, setPosts] = useState(() =>
    identity.useBundledContent ? FALLBACK_BLOG.map(toCard) : []
  );
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(posts.map(b => b.category).filter(Boolean))];

  useEffect(() => {
    let active2 = true;
    setPosts(identity.useBundledContent ? FALLBACK_BLOG.map(toCard) : []);
    setFilter('All');
    api.blog
      .list({ limit: 100, sort: 'order' })
      .then(({ items: fetched }) => {
        if (active2 && Array.isArray(fetched) && fetched.length) {
          const next = fetched.map(toCard);
          setPosts(next);
          setFilter(f => (next.some(b => b.category === f) ? f : 'All'));
        }
      })
      .catch(() => {
        // keep the bundled fallback content
      });
    return () => {
      active2 = false;
    };
  }, [slug, identity.useBundledContent]);

  if (!posts.length) return null;

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };

  const filtered =
    filter === 'All' ? posts : posts.filter(b => b.category === filter);

  return (
    <>
      {/* ---------------- MODAL ---------------- */}
      {active && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center px-4 z-[100]"
          onClick={() => setActive(null)}
        >
          <motion.div
            onClick={e => e.stopPropagation()}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#0d1a2d] max-w-xl w-full p-5 sm:p-8 rounded-2xl border border-white/10 relative max-h-[90vh] overflow-y-auto"
          >
            <button
              className="absolute top-4 right-4 text-gray-300 hover:text-white z-10"
              onClick={() => setActive(null)}
            >
              <FaTimes size={20} />
            </button>

            {active.img ? (
              <img
                src={active.img}
                className="rounded-lg mb-6 w-full h-48 sm:h-64 object-cover"
                alt={active.title}
              />
            ) : (
              <div className="rounded-lg mb-6 w-full h-48 sm:h-64 bg-white/5" />
            )}

            <h2 className="text-xl sm:text-2xl font-bold mb-3 text-white">{active.title}</h2>
            <p className="text-gray-400 text-sm mb-4">{active.date} • {active.category}</p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{active.content}</p>
          </motion.div>
        </div>
      )}

      {/* ---------------- BLOG SECTION ---------------- */}
      <section className="py-24 bg-[--bg-main] text-[--text-body]" id="blog">
        <div className="container mx-auto px-6">
          {/* Title */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mb-12 sm:mb-16 text-[--text-heading]"
          >
            Featured <span className="text-cyan-400">Blogs</span>
          </motion.h2>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="flex justify-center gap-3 mb-12 flex-wrap"
          >
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full transition text-[13px] sm:text-sm border
                ${
                  filter === cat
                    ? 'bg-cyan-400 text-[--bg-main] font-semibold'
                    : 'border-[--border-glass] text-[--text-muted] hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl overflow-hidden bg-[--bg-surface] backdrop-blur-xl border border-[--border-glass] shadow-xl hover:shadow-[--accent-glow] transition cursor-pointer flex flex-col"
              >
                {post.img ? (
                  <img
                    src={post.img}
                    className="w-full h-44 sm:h-48 object-cover"
                    alt={post.title}
                  />
                ) : (
                  <div className="w-full h-44 sm:h-48 bg-white/5" />
                )}

                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs sm:text-sm text-cyan-400 font-medium">{post.category}</span>

                  <h3 className="text-lg sm:text-xl font-semibold mt-2 line-clamp-2 text-[--text-heading]">{post.title}</h3>

                  <p className="text-[--text-muted] text-xs sm:text-sm mt-3 line-clamp-3 leading-relaxed">
                    {post.content}
                  </p>

                  <button
                    onClick={() => setActive(post)}
                    className="flex items-center gap-2 mt-auto pt-5 text-cyan-400 hover:gap-3 transition-all text-sm sm:text-base font-semibold"
                  >
                    Read More <FaArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
