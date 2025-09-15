import { useState, useEffect } from 'react';

interface BlogPost {
  id: string;
  title: string;
  filename: string;
  publishDate: string;
  author: string;
  tags: string[];
  excerpt: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 'getting-started-with-posthog',
    title: 'Getting Started with PostHog',
    filename: 'getting-started-with-posthog.md',
    publishDate: 'January 15, 2024',
    author: 'PostHog Team',
    tags: ['tutorial', 'onboarding', 'analytics'],
    excerpt: 'Learn how to get started with PostHog and unlock the power of product analytics for your application.'
  },
  {
    id: 'feature-flags-best-practices',
    title: 'Feature Flags Best Practices',
    filename: 'feature-flags-best-practices.md',
    publishDate: 'February 8, 2024',
    author: 'Engineering Team',
    tags: ['feature-flags', 'deployment', 'best-practices'],
    excerpt: 'Discover the best practices for using feature flags to deploy code safely and run effective A/B tests.'
  },
  {
    id: 'session-recordings-deep-dive',
    title: 'Session Recordings: A Deep Dive',
    filename: 'session-recordings-deep-dive.md',
    publishDate: 'March 12, 2024',
    author: 'Product Team',
    tags: ['session-recordings', 'user-experience', 'debugging'],
    excerpt: 'Learn how session recordings can help you understand user behavior and debug issues faster.'
  }
];

export default function BlogComponent() {
  const [currentView, setCurrentView] = useState<'list' | 'post'>('list');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [postContent, setPostContent] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const openPost = async (post: BlogPost) => {
    setLoading(true);
    try {
      const response = await fetch(`/blog/${post.filename}`);
      if (response.ok) {
        const content = await response.text();
        setPostContent(content);
        setSelectedPost(post);
        setCurrentView('post');
      } else {
        setPostContent('# Error\n\nFailed to load blog post content.');
        setSelectedPost(post);
        setCurrentView('post');
      }
    } catch (error) {
      setPostContent('# Error\n\nFailed to fetch blog post.');
      setSelectedPost(post);
      setCurrentView('post');
    }
    setLoading(false);
  };

  const backToList = () => {
    setCurrentView('list');
    setSelectedPost(null);
    setPostContent('');
  };

  const formatMarkdownToHtml = (markdown: string) => {
    // Simple markdown parsing for demo
    return markdown
      .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold mb-4 text-gray-900">$1</h1>')
      .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-semibold mb-3 mt-6 text-gray-900">$1</h2>')
      .replace(/^### (.*$)/gm, '<h3 class="text-xl font-semibold mb-2 mt-4 text-gray-900">$1</h3>')
      .replace(/^\*\*(.*?)\*\*/gm, '<strong class="font-semibold">$1</strong>')
      .replace(/^\- (.*$)/gm, '<li class="mb-1">$1</li>')
      .replace(/```(\w+)?\n([\s\S]*?)\n```/g, '<pre class="bg-gray-100 p-4 rounded-lg mb-4 overflow-x-auto"><code class="text-sm">$2</code></pre>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-2 py-1 rounded text-sm">$1</code>')
      .replace(/\n\n/g, '</p><p class="mb-4">')
      .replace(/^\n/, '<p class="mb-4">')
      + '</p>';
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <div className="text-gray-600">Loading blog post...</div>
        </div>
      </div>
    );
  }

  if (currentView === 'post') {
    return (
      <div className="h-full bg-white flex flex-col">
        {/* Blog post header */}
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between">
            <button
              onClick={backToList}
              className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 transition-colors font-medium"
            >
              <span>←</span>
              <span>Back to Blog List</span>
            </button>
            <div className="text-sm text-gray-500">
              📝 Blog Post
            </div>
          </div>
        </div>

        {/* Blog post content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-6">
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ 
                __html: formatMarkdownToHtml(postContent)
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-50">
      {/* Blog header */}
      <div className="border-b border-gray-200 px-6 py-4 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Blog</h2>
            <p className="text-gray-600">Latest posts and insights from the PostHog team</p>
          </div>
          <div className="text-2xl">📝</div>
        </div>
      </div>

      {/* Blog posts list */}
      <div className="p-6">
        <div className="space-y-4">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => openPost(post)}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900 hover:text-orange-600 transition-colors">
                  {post.title}
                </h3>
                <div className="text-sm text-gray-500 ml-4">
                  {post.publishDate}
                </div>
              </div>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-500">
                    By {post.author}
                  </span>
                  <div className="flex items-center space-x-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-orange-100 text-orange-600 text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="text-orange-600 hover:text-orange-700 text-sm font-semibold">
                  Read more →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>💡 Want to write for the PostHog blog? <a href="#" className="text-orange-600 hover:underline font-medium">Get in touch!</a></p>
        </div>
      </div>
    </div>
  );
}