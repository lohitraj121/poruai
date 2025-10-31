"use client"

import { useState, useEffect } from "react"

export function LogoRenderer({ svgContent }: { svgContent: string }) {
  const [renderedLogo, setRenderedLogo] = useState<string>("")

  useEffect(() => {
    if (svgContent) {
      setRenderedLogo(svgContent)
    }
  }, [svgContent])

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div dangerouslySetInnerHTML={{ __html: renderedLogo }} className="w-24 h-24 md:w-32 md:h-32" />
    </div>
  )
}

export function MockupPreview({ htmlContent }: { htmlContent: string }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !htmlContent) {
    return (
      <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">Loading preview...</p>
      </div>
    )
  }

  return (
    <iframe
      srcDoc={htmlContent}
      className="w-full h-96 rounded-lg border border-border/30"
      title="Website Preview"
      sandbox={{
        allow: ["same-origin", "scripts"],
      }}
    />
  )
}
