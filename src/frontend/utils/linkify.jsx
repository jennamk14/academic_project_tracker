// Detect URLs in text and return linkified JSX
export const linkifyText = (text) => {
  if (!text) return text;

  // Enhanced URL regex to catch Google Docs, Overleaf, and other common URLs
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, index) => {
    if (part.match(urlRegex)) {
      const url = part;
      let displayText = url;

      // Format display text for common services
      if (url.includes('docs.google.com')) {
        displayText = '📄 Google Doc';
      } else if (url.includes('drive.google.com')) {
        displayText = '📁 Google Drive';
      } else if (url.includes('overleaf.com')) {
        displayText = '📝 Overleaf Document';
      } else if (url.includes('github.com')) {
        displayText = '🐙 GitHub';
      } else if (url.includes('notion.so')) {
        displayText = '📋 Notion';
      } else {
        // Shorten long URLs
        displayText = url.length > 40 ? url.substring(0, 37) + '...' : url;
      }

      return (
        <a
          key={index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 underline hover:no-underline inline-flex items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          {displayText}
          <span className="text-xs">↗</span>
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
};

// Extract domain from URL for display
export const getDomainFromUrl = (url) => {
  try {
    const domain = new URL(url).hostname.replace('www.', '');
    return domain;
  } catch {
    return url;
  }
};
