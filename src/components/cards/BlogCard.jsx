// src/components/cards/BlogCard.jsx
import { useState, useEffect } from 'react';
import { blog } from '../../data/portfolio';

const ArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d="M7 17 17 7M7 7h10v10"/>
  </svg>
);

const PenIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9"/>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
  </svg>
);

const MediumIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
  </svg>
);

function PostSkeleton() {
  return (
    <div style={{ padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', backgroundColor: 'var(--bg-subtle)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ height: '12px', borderRadius: '4px', backgroundColor: 'var(--border)', width: '80%', animation: 'pulse 1.5s ease-in-out infinite' }} />
      <div style={{ height: '10px', borderRadius: '4px', backgroundColor: 'var(--border)', width: '55%', animation: 'pulse 1.5s ease-in-out infinite 0.2s' }} />
    </div>
  );
}

function PostItem({ post }) {
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : null;

  return (
    <a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className="blog-post-item"
      aria-label={post.title}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="blog-post-title">
          {post.title}
        </div>
        {post.subtitle && (
          <div className="blog-post-subtitle">
            {post.subtitle}
          </div>
        )}
        {formattedDate && (
          <div className="meta-date" style={{ marginTop: '8px' }}>
            {formattedDate}
          </div>
        )}
      </div>
      <ArrowIcon />
    </a>
  );
}

// Strategy 1: allorigins raw proxy — fetch XML and parse with DOMParser
async function fetchViaAllOrigins(rssUrl, maxPosts) {
  const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`;
  const res = await fetch(proxyUrl, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`allorigins HTTP ${res.status}`);
  const xmlText = await res.text();
  if (!xmlText || !xmlText.includes('<item>')) throw new Error('allorigins: no items in XML');

  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'text/xml');
  const parseError = doc.querySelector('parsererror');
  if (parseError) throw new Error('allorigins: XML parse error');

  const items = Array.from(doc.querySelectorAll('item')).slice(0, maxPosts);
  if (items.length === 0) throw new Error('allorigins: 0 items');

  return items.map((item) => {
    const getText = (tag) => item.querySelector(tag)?.textContent?.trim() ?? '';
    const rawDesc = getText('description');
    const subtitle = rawDesc
      ? rawDesc.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) + '…'
      : '';
    return {
      title: getText('title'),
      subtitle,
      link: getText('link') || getText('guid'),
      date: getText('pubDate'),
    };
  });
}

// Strategy 2: rss2json proxy
async function fetchViaRss2Json(rssUrl, maxPosts) {
  const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
  const res = await fetch(proxyUrl, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`rss2json HTTP ${res.status}`);
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(`rss2json status: ${data.status}`);
  if (!data.items?.length) throw new Error('rss2json: 0 items');

  return data.items.slice(0, maxPosts).map((item) => ({
    title: item.title,
    subtitle: item.description
      ? item.description.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) + '…'
      : '',
    link: item.link,
    date: item.pubDate,
  }));
}

// Try each proxy in order; throws only if all fail
async function fetchMediumPosts(username, maxPosts) {
  const rssUrl = `https://medium.com/feed/@${username}`;
  const strategies = [
    () => fetchViaAllOrigins(rssUrl, maxPosts),
    () => fetchViaRss2Json(rssUrl, maxPosts),
  ];
  let lastErr;
  for (const strategy of strategies) {
    try {
      const items = await strategy();
      if (items.length > 0) return items;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr ?? new Error('All RSS strategies failed');
}

export default function BlogCard() {
  const [posts, setPosts] = useState(null); // null = loading
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchMediumPosts(blog.mediumUsername, blog.maxPosts)
      .then((items) => {
        setPosts(items.length > 0 ? items : blog.placeholders);
      })
      .catch(() => {
        setError(true);
        setPosts(blog.placeholders);
      });
  }, []);

  return (
    <div
      className="bento-card col-span-12 animate-fade-up"
      style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <div className="section-label" style={{ marginBottom: 0 }}>Blog</div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-micro)',
              fontWeight: 'var(--weight-medium)',
              color: 'var(--text-tertiary)',
              backgroundColor: 'var(--bg-subtle)',
              padding: '2.5px 8px',
              borderRadius: '99px',
              border: '1px solid var(--border)',
              lineHeight: 1.2,
            }}
          >
            <MediumIcon />
            Medium
          </div>
          {error && (
            <span className="meta-date">
              (offline — showing saved articles)
            </span>
          )}
        </div>
        <a
          href={`https://medium.com/@${blog.mediumUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link project-link-primary"
          style={{ fontWeight: 'var(--weight-medium)' }}
        >
          All posts <ArrowIcon />
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
        {posts === null ? (
          // Loading skeletons
          Array.from({ length: blog.maxPosts }).map((_, i) => (
            <PostSkeleton key={i} />
          ))
        ) : (
          posts.map((post, i) => (
            <PostItem key={i} post={post} />
          ))
        )}
      </div>
    </div>
  );
}
