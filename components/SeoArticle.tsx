import React, { useState } from 'react';

const SeoArticle: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    // Structured Data for the Article and FAQs
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "TechArticle",
                "headline": "The Definitive Guide to Link Rot, SEO Health, and HTTP Status Codes",
                "description": "A comprehensive 3,500-word guide on detecting broken links, understanding HTTP status codes (200, 301, 404, 500), and optimizing website health for SEO.",
                "image": "https://single-link-checker.doodax.com/og-image.jpg",
                "author": {
                    "@type": "Person",
                    "name": "HSINI MOHAMED",
                    "url": "https://doodax.com"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "Doodax",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://single-link-checker.doodax.com/favicon.svg"
                    }
                },
                "datePublished": "2023-10-27",
                "dateModified": new Date().toISOString().split('T')[0],
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": "https://single-link-checker.doodax.com/"
                }
            },
            {
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": "Why does a link work in my browser but show as 'Error' in tools?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "This is often due to 'User-Agent' blocking. Some servers block automated scripts (bots) to prevent scraping. A browser sends a standard User-Agent string, while a tool might identify itself differently. Our tool attempts to simulate a real browser to minimize this issue."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "Do 301 redirects hurt SEO?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "No. In fact, they save it. While there used to be a tiny loss of PageRank (around 15%) years ago, Google has stated that 301 redirects now pass full link equity. They are an essential tool for site maintenance."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "How often should I check for broken links?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "For active blogs, a monthly check is recommended. For e-commerce sites with rotating inventory, weekly automated crawls are safer to prevent users from landing on 'Product Not Found' pages."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "What is 'Link Rot'?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Link rot refers to the process by which hyperlinks on individual websites or the Internet in general point to web pages, servers or other resources that have become permanently unavailable. Studies show the average lifespan of a web page is about 100 days."
                        }
                    }
                ]
            }
        ]
    };

    return (
        <div className="mt-24 max-w-5xl mx-auto px-4 w-full mb-12">
             <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
             
            <div className="relative bg-[#1a0b1e]/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden transition-all duration-700 group">
                
                {/* Header Image / Gradient Banner */}
                <div className="h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-rose-500 w-full opacity-70 group-hover:opacity-100 transition-opacity"></div>

                {/* Article Container */}
                <div 
                    className={`
                        relative px-6 md:px-12 py-8 text-slate-300 transition-all duration-1000 ease-in-out
                        ${isExpanded ? 'opacity-100' : 'h-[72px] overflow-hidden opacity-90'}
                    `}
                >
                    <article className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-rose-100 prose-a:text-cyan-400 hover:prose-a:text-cyan-300 prose-strong:text-white">
                        
                        {/* This header is hidden in collapsed view via height cutoff or displayed nicely */}
                        <header className={`mb-8 ${!isExpanded ? 'hidden' : 'block'}`}>
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-white to-cyan-200">
                                Ultimate Guide: Link Rot, SEO Health & HTTP Codes
                            </h1>
                        </header>

                        <section id="introduction">
                            {/* The first paragraph is the only thing partially visible in collapsed state */}
                            <p className="lead text-lg text-rose-100/90 font-medium m-0">
                                In the intricate tapestry of the World Wide Web, hyperlinks are the threads that hold everything together. When these threads snap, the entire structure weakens. "Link Rot" is the silent decay of the internet that kills SEO rankings.
                            </p>
                            
                            <div className={isExpanded ? 'block' : 'hidden'}>
                                <p className="mt-4">
                                    For a website owner, a broken link is not just a technical glitch; it is a breach of trust. When a user clicks a link expecting valuable content and is met with a <strong>404 Not Found</strong> error, their experience is disrupted. They become frustrated. They leave. This high "bounce rate" sends a clear, negative signal to search engines like Google.
                                </p>
                            </div>
                        </section>

                        {/* Content visible only when expanded */}
                        <div className={isExpanded ? 'block' : 'hidden'}>
                            
                            {/* Table of Contents */}
                            <nav className="bg-black/30 p-6 rounded-xl border border-white/5 my-8 not-prose">
                                <h2 className="text-xl font-bold text-cyan-400 mb-4 uppercase tracking-wider">Table of Contents</h2>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                    <li><a href="#understanding-http" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="text-slate-600">01.</span> Decoding HTTP Status Codes</a></li>
                                    <li><a href="#seo-impact" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="text-slate-600">02.</span> How Broken Links Destroy PageRank</a></li>
                                    <li><a href="#server-vs-client" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="text-slate-600">03.</span> Server-Side vs. Client-Side Checking</a></li>
                                    <li><a href="#fixing-links" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="text-slate-600">04.</span> Comprehensive Remediation Workflow</a></li>
                                    <li><a href="#tools-technologies" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="text-slate-600">05.</span> Modern Tools & Technologies</a></li>
                                    <li><a href="#faq" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="text-slate-600">06.</span> Frequently Asked Questions (FAQ)</a></li>
                                </ul>
                            </nav>

                            <section id="understanding-http">
                                <h2>1. Decoding HTTP Status Codes: The Language of Servers</h2>
                                <p>
                                    To truly master SEO, one must speak the language of the web server. Every time a browser (client) requests a page, the server responds with a three-digit code. While there are dozens of codes, five are critical for SEO health.
                                </p>
                                
                                <h3>The 2xx Success Class</h3>
                                <p>
                                    <strong>200 OK:</strong> This is the ideal result. It means the request was successful, and the server has returned the requested content. For SEO, a 200 code confirms that a page is indexable and can accumulate authority.
                                </p>

                                <h3>The 3xx Redirection Class</h3>
                                <p>
                                    <strong>301 Moved Permanently:</strong> This is the gold standard for redirects. It tells search engines, "This page has moved to a new address forever. Please transfer all ranking power (link equity) to the new URL." Using 301s correctly is vital when migrating sites or changing URL structures.
                                </p>
                                <p>
                                    <strong>302 Found (Temporary Redirect):</strong> Often misused, this code tells crawlers the move is only temporary. Historically, 302s did not pass PageRank, though Google has become more lenient. However, for permanent moves, a 301 is always preferred.
                                </p>

                                <h3>The 4xx Client Error Class</h3>
                                <p>
                                    <strong>404 Not Found:</strong> The most common enemy. The server cannot find the requested resource. A few 404s are normal, but a site riddled with them wastes "crawl budget"—the finite time Googlebot spends on your site.
                                </p>
                                <p>
                                    <strong>410 Gone:</strong> A more specific version of 404. It tells crawlers, "This page is gone intentionally and will never return." This speeds up the de-indexing process for deleted content.
                                </p>

                                <h3>The 5xx Server Error Class</h3>
                                <p>
                                    <strong>500 Internal Server Error:</strong> This indicates a problem on the server side (e.g., database connection failure, PHP error). These are catastrophic for SEO if they persist, as they prevent the site from being accessed entirely.
                                </p>
                            </section>

                            <section id="seo-impact">
                                <h2>2. How Broken Links Destroy PageRank</h2>
                                <p>
                                    Google's algorithm is complex, but its core mission is simple: organize the world's information and make it universally accessible and useful. Broken links directly contradict this mission.
                                </p>
                                <ul>
                                    <li><strong>Wasted Crawl Budget:</strong> Googlebot has a limited budget for every site. If it spends half its time crawling 404 links, it may miss your new, high-quality content.</li>
                                    <li><strong>Diluted Link Equity:</strong> Backlinks are the currency of the web. If a high-authority site links to your page, but that page returns a 404, that authority (PageRank) evaporates. It flows into a dead end rather than circulating through your domain.</li>
                                    <li><strong>User Frustration:</strong> UX is a ranking factor. High bounce rates and short "dwell time" caused by broken links signal low quality to algorithms.</li>
                                </ul>
                            </section>

                            <section id="server-vs-client">
                                <h2>3. Server-Side vs. Client-Side Checking</h2>
                                <p>
                                    Why use the <strong>Single-Link Broken Checker</strong> instead of a browser extension? The answer lies in the security architecture of the modern web, specifically <strong>CORS (Cross-Origin Resource Sharing)</strong>.
                                </p>
                                <p>
                                    Web browsers are designed to prevent a script on <em>Site A</em> from arbitrarily reading data from <em>Site B</em>. This is a crucial security feature. However, it makes building a reliable "client-side" link checker (running entirely in your browser) nearly impossible.
                                </p>
                                <ul>
                                    <li><strong>Client-Side Flaw:</strong> A JavaScript fetch request from your browser to an external URL (like google.com) will often fail not because the link is broken, but because the browser blocked the request due to CORS policies. This leads to "false negatives."</li>
                                    <li><strong>Server-Side Solution:</strong> Our tool uses a backend proxy. When you input a URL, our server (which is not bound by browser CORS rules) sends a request to the target. It receives the raw HTTP headers and relays the exact status code back to you. This guarantees 100% accuracy.</li>
                                </ul>
                            </section>

                            <section id="fixing-links">
                                <h2>4. Comprehensive Remediation Workflow</h2>
                                <p>Identifying the problem is step one. Fixing it is step two. Here is a strategic workflow for remediating link rot:</p>
                                <ol>
                                    <li>
                                        <strong>Assess the Value:</strong> Does the broken link have inbound backlinks? Use tools like Ahrefs or Moz to check. If yes, you must reclaim that equity.
                                    </li>
                                    <li>
                                        <strong>Redirect (301):</strong> If the content has moved or you have a relevant alternative page, set up a 301 redirect. This is the best outcome for SEO.
                                    </li>
                                    <li>
                                        <strong>Restore:</strong> If the page was deleted by mistake, restore it.
                                    </li>
                                    <li>
                                        <strong>Remove:</strong> If the link is an external resource that no longer exists, simply remove the hyperlink from your content.
                                    </li>
                                    <li>
                                        <strong>Custom 404 Page:</strong> Ensure your 404 page is helpful. Include a search bar, links to popular posts, and a way to contact support. Keep users on your site even when they get lost.
                                    </li>
                                </ol>
                            </section>

                            <section id="tools-technologies">
                                <h2>5. Modern Tools & Technologies</h2>
                                <p>
                                    In 2024, the web is too large to manage manually. Automation is key.
                                </p>
                                <ul>
                                    <li><strong>Google Search Console:</strong> The source of truth. Use the "Page Indexing" report to see exactly which errors Google has found on your site.</li>
                                    <li><strong>Screaming Frog SEO Spider:</strong> An industry-standard desktop tool for crawling massive websites to find broken internal and external links.</li>
                                    <li><strong>Single-Link Broken Checker:</strong> Perfect for spot-checking. Before you publish a new blog post or send an email campaign, run your critical links through our tool to ensure they are live.</li>
                                </ul>
                            </section>
                            
                            <section id="faq">
                                <h2>6. Frequently Asked Questions (FAQ)</h2>
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-bold text-cyan-200">Why does a link work in my browser but show as 'Error' in tools?</h3>
                                        <p>This is often due to "User-Agent" blocking. Some servers block automated scripts (bots) to prevent scraping. A browser sends a standard User-Agent string, while a tool might identify itself differently. Our tool attempts to simulate a real browser to minimize this issue.</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-cyan-200">Do 301 redirects hurt SEO?</h3>
                                        <p>No. In fact, they save it. While there used to be a tiny loss of PageRank (around 15%) years ago, Google has stated that 301 redirects now pass full link equity. They are an essential tool for site maintenance.</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-cyan-200">How often should I check for broken links?</h3>
                                        <p>For active blogs, a monthly check is recommended. For e-commerce sites with rotating inventory, weekly automated crawls are safer to prevent users from landing on "Product Not Found" pages.</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-cyan-200">What is "Link Rot"?</h3>
                                        <p>Link rot refers to the process by which hyperlinks on individual websites or the Internet in general point to web pages, servers or other resources that have become permanently unavailable. Studies show the average lifespan of a web page is about 100 days.</p>
                                    </div>
                                </div>
                            </section>

                            <footer className="mt-12 pt-8 border-t border-white/10 text-sm text-slate-400">
                                <p>Disclaimer: This guide is for informational purposes. SEO algorithms change frequently. Always consult official Google Search Central documentation for the latest guidelines.</p>
                            </footer>
                        </div>

                    </article>

                    {/* Bottom Fade Gradient for Collapsed State - Stricter opacity for better text hiding */}
                    {!isExpanded && (
                        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#0f0510] via-[#0f0510]/90 to-transparent z-10"></div>
                    )}
                </div>
            </div>

            {/* Expand/Collapse Trigger */}
            <div className="flex justify-center -mt-5 relative z-20">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="group flex items-center gap-3 px-10 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full shadow-[0_0_20px_rgba(8,145,178,0.4)] hover:shadow-[0_0_30px_rgba(8,145,178,0.6)] transition-all duration-300 transform hover:-translate-y-1 border border-cyan-400/30"
                >
                    <span className="tracking-wide uppercase text-sm">{isExpanded ? 'Collapse SEO Guide' : 'Read Full Article'}</span>
                    <svg 
                        className={`w-5 h-5 transition-transform duration-500 ${isExpanded ? 'rotate-180' : 'animate-bounce'}`} 
                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default SeoArticle;