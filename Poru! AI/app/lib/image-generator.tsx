import { generateText } from "ai"

export async function generateLogoSvg(ventureName: string, description: string): Promise<string> {
  try {
    const { text: svgLogo } = await generateText({
      model: "openai/gpt-4o",
      prompt: `You are an expert minimalist logo designer specializing in tech startups. Create a professional SVG logo for "${ventureName}".

Description: ${description}

Requirements:
- ONLY return valid SVG code between <svg> and </svg> tags
- Dimensions: viewBox="0 0 200 200"
- Use these colors: Primary: #00FFC8 (teal), Secondary: #0077FF (blue), Accent: #1a1a1f (dark)
- Modern, minimalist design
- Scalable and works at any size
- Professional and tech-focused
- Can optionally include the first letter of the company name

Example format:
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <!-- logo design here -->
</svg>`,
      maxOutputTokens: 800,
    })

    const cleanedSvg = svgLogo
      .replace(/^```svg\n?/g, "")
      .replace(/\n?```$/g, "")
      .trim()

    // Validate SVG structure
    if (!cleanedSvg.includes("<svg") || !cleanedSvg.includes("</svg>")) {
      return generateFallbackLogo(ventureName)
    }

    return cleanedSvg
  } catch (error) {
    console.error("Logo generation error:", error)
    return generateFallbackLogo(ventureName)
  }
}

export async function generateWebsiteMockupHtml(
  ventureName: string,
  tagline: string,
  description: string,
  backgroundColor?: string,
): Promise<string> {
  try {
    const { text: htmlMockup } = await generateText({
      model: "openai/gpt-4o",
      prompt: `You are an expert web designer. Create a stunning, modern HTML landing page for "${ventureName}".

Tagline: ${tagline}
Description: ${description}
Brand Color: ${backgroundColor || "#00FFC8"}

Requirements:
- ONLY return complete HTML starting with <!DOCTYPE html>
- Include inline CSS in <style> tags (no external stylesheets)
- Responsive design (mobile-first)
- Glassmorphism and gradient effects
- Sections: Hero, Features, Benefits, CTA, Footer
- Beautiful typography and spacing
- Uses the brand color prominently
- Modern and professional
- Include placeholder images with descriptive alt text

Return ONLY the complete HTML code, starting with <!DOCTYPE html> and ending with </html>.`,
      maxOutputTokens: 3000,
    })

    const cleanedHtml = htmlMockup
      .replace(/^```html\n?/g, "")
      .replace(/\n?```$/g, "")
      .trim()

    // Ensure it starts with DOCTYPE
    if (!cleanedHtml.includes("<!DOCTYPE")) {
      return `<!DOCTYPE html>
${cleanedHtml}`
    }

    return cleanedHtml
  } catch (error) {
    console.error("Mockup generation error:", error)
    return generateFallbackMockup(ventureName, tagline, backgroundColor)
  }
}

export function generateFallbackLogo(ventureName: string): string {
  const initials = ventureName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase()

  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#00FFC8;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0077FF;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" rx="20" fill="url(#gradient)"/>
  <text x="100" y="120" font-size="72" font-weight="bold" fill="white" text-anchor="middle" font-family="Arial, sans-serif">
    ${initials}
  </text>
</svg>`
}

export function generateFallbackMockup(ventureName: string, tagline: string, brandColor = "#00FFC8"): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${ventureName}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background: linear-gradient(135deg, #0b0b0d 0%, #1a1a1f 100%);
      color: #ffffff;
      overflow-x: hidden;
    }
    
    header {
      padding: 2rem;
      text-align: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .hero {
      min-height: 60vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 4rem 2rem;
      background: linear-gradient(135deg, rgba(0, 255, 200, 0.05) 0%, rgba(0, 119, 255, 0.05) 100%);
    }
    
    h1 {
      font-size: 4rem;
      margin-bottom: 1rem;
      background: linear-gradient(135deg, #00FFC8 0%, #0077FF 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .tagline {
      font-size: 1.5rem;
      color: #aaa;
      margin-bottom: 2rem;
    }
    
    .cta-button {
      background: linear-gradient(135deg, #00FFC8 0%, #0077FF 100%);
      color: #0b0b0d;
      padding: 1rem 2rem;
      font-size: 1.1rem;
      font-weight: 600;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: transform 0.3s;
    }
    
    .cta-button:hover {
      transform: scale(1.05);
    }
    
    .features {
      padding: 4rem 2rem;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }
    
    .feature-card {
      padding: 2rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(0, 255, 200, 0.2);
      border-radius: 12px;
      backdrop-filter: blur(10px);
    }
    
    .feature-card h3 {
      color: #00FFC8;
      margin-bottom: 0.5rem;
    }
    
    footer {
      text-align: center;
      padding: 2rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      color: #666;
    }
  </style>
</head>
<body>
  <header>
    <h2>${ventureName}</h2>
  </header>
  
  <main>
    <section class="hero">
      <h1>${ventureName}</h1>
      <p class="tagline">${tagline}</p>
      <button class="cta-button">Get Started</button>
    </section>
    
    <section class="features">
      <div class="feature-card">
        <h3>Feature One</h3>
        <p>Experience cutting-edge technology designed for your success.</p>
      </div>
      <div class="feature-card">
        <h3>Feature Two</h3>
        <p>Powerful tools that scale with your business needs.</p>
      </div>
      <div class="feature-card">
        <h3>Feature Three</h3>
        <p>Enterprise-grade security and reliability built in.</p>
      </div>
    </section>
  </main>
  
  <footer>
    <p>&copy; 2025 ${ventureName}. All rights reserved.</p>
  </footer>
</body>
</html>`
}
