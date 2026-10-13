import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Icons library.
 * 
 * Sources verified against node_modules/devicon:
 * - GitLab: Available in devicon (`icons/gitlab/gitlab-plain.svg` & `gitlab-original.svg`).
 * - LinkedIn: Available in devicon (`icons/linkedin/linkedin-plain.svg` & `linkedin-original.svg`).
 * - TikTok: NOT available in devicon -> Precision SVG implementation.
 * - Telegram: NOT available in devicon -> Precision SVG implementation.
 */

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  colored?: boolean
}

/**
 * GitLab Icon directly from the `devicon` package (`node_modules/devicon/icons/gitlab/`).
 * Supports `colored` prop for official GitLab brand colors (#E24329, #FC6D26, #FCA326),
 * or defaults to `currentColor` so Tailwind text colors (e.g., text-orange-500) apply.
 */
export function GitLabIcon({ colored = false, className, ...props }: IconProps) {
  if (colored) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        xmlSpace="preserve"
        className={cn("inline-block shrink-0", className)}
        {...props}
      >
        <path fill="#E24329" d="m124.755 51.382-.177-.452L107.47 6.282a4.459 4.459 0 0 0-1.761-2.121 4.581 4.581 0 0 0-5.236.281 4.578 4.578 0 0 0-1.518 2.304L87.404 42.088H40.629L29.077 6.746a4.492 4.492 0 0 0-1.518-2.31 4.581 4.581 0 0 0-5.236-.281 4.502 4.502 0 0 0-1.761 2.121L3.422 50.904l-.17.452c-5.059 13.219-.763 28.192 10.537 36.716l.059.046.157.111 26.061 19.516 12.893 9.758 7.854 5.93a5.283 5.283 0 0 0 6.388 0l7.854-5.93 12.893-9.758 26.218-19.634.065-.052c11.273-8.526 15.562-23.472 10.524-36.677z" />
        <path fill="#FC6D26" d="m124.755 51.382-.177-.452a57.79 57.79 0 0 0-23.005 10.341L64 89.682c12.795 9.68 23.934 18.09 23.934 18.09l26.218-19.634.065-.052c11.291-8.527 15.586-23.488 10.538-36.704z" />
        <path fill="#FCA326" d="m40.066 107.771 12.893 9.758 7.854 5.93a5.283 5.283 0 0 0 6.388 0l7.854-5.93 12.893-9.758s-11.152-8.436-23.947-18.09a18379.202 18379.202 0 0 0-23.935 18.09z" />
        <path fill="#FC6D26" d="M26.42 61.271A57.73 57.73 0 0 0 3.422 50.904l-.17.452c-5.059 13.219-.763 28.192 10.537 36.716l.059.046.157.111 26.061 19.516L64 89.655 26.42 61.271z" />
      </svg>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      xmlSpace="preserve"
      fill="currentColor"
      className={cn("inline-block shrink-0", className)}
      {...props}
    >
      <path d="m124.758 51.396-.177-.452-17.107-44.648a4.459 4.459 0 0 0-1.761-2.121 4.581 4.581 0 0 0-5.236.281 4.578 4.578 0 0 0-1.518 2.304L87.407 42.102H40.632L29.081 6.761a4.492 4.492 0 0 0-1.518-2.31 4.581 4.581 0 0 0-5.236-.281 4.502 4.502 0 0 0-1.761 2.121L3.425 50.918l-.17.452c-5.059 13.219-.763 28.192 10.537 36.716l.059.046.157.111 26.061 19.516 12.893 9.758 7.854 5.93a5.283 5.283 0 0 0 6.388 0l7.854-5.93 12.893-9.758 26.218-19.634.065-.052c11.274-8.526 15.562-23.472 10.524-36.677z" />
    </svg>
  )
}

/**
 * LinkedIn Icon directly from the `devicon` package (`node_modules/devicon/icons/linkedin/`).
 * Supports `colored` prop for official LinkedIn blue (#0076b2),
 * or defaults to `currentColor` for Tailwind styling.
 */
export function LinkedInIcon({ colored = false, className, ...props }: IconProps) {
  if (colored) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        className={cn("inline-block shrink-0", className)}
        {...props}
      >
        <path
          fill="#0076b2"
          d="M116 3H12a8.91 8.91 0 00-9 8.8v104.42a8.91 8.91 0 009 8.78h104a8.93 8.93 0 009-8.81V11.77A8.93 8.93 0 00116 3z"
        />
        <path
          fill="#fff"
          d="M21.06 48.73h18.11V107H21.06zm9.06-29a10.5 10.5 0 11-10.5 10.49 10.5 10.5 0 0110.5-10.49M50.53 48.73h17.36v8h.24c2.42-4.58 8.32-9.41 17.13-9.41C103.6 47.28 107 59.35 107 75v32H88.89V78.65c0-6.75-.12-15.44-9.41-15.44s-10.87 7.36-10.87 15V107H50.53z"
        />
      </svg>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      fill="currentColor"
      className={cn("inline-block shrink-0", className)}
      {...props}
    >
      <path d="M116 3H12a8.91 8.91 0 00-9 8.8v104.42a8.91 8.91 0 009 8.78h104a8.93 8.93 0 009-8.81V11.77A8.93 8.93 0 00116 3zM39.17 107H21.06V48.73h18.11zm-9-66.21a10.5 10.5 0 1110.49-10.5 10.5 10.5 0 01-10.54 10.48zM107 107H88.89V78.65c0-6.75-.12-15.44-9.41-15.44s-10.87 7.36-10.87 15V107H50.53V48.73h17.36v8h.24c2.42-4.58 8.32-9.41 17.13-9.41C103.6 47.28 107 59.35 107 75z" />
    </svg>
  )
}

/**
 * Telegram Icon.
 * Note: Not present in `devicon` package (`node_modules/devicon/icons`).
 * Formatted as clean, high-precision SVG vector.
 */
export function TelegramIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("inline-block shrink-0", className)}
      {...props}
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

/**
 * TikTok Icon.
 * Note: Not present in `devicon` package (`node_modules/devicon/icons`).
 * Formatted as clean, high-precision SVG vector.
 */
export function TikTokIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("inline-block shrink-0", className)}
      {...props}
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  )
}

/**
 * DevIcon font component helper for rendering any icon class from `devicon/devicon.min.css`.
 * Example: `<DevIcon name="gitlab" colored />`
 */
export function DevIcon({
  name,
  variant = "plain",
  colored = false,
  className,
}: {
  name: string
  variant?: "plain" | "original" | "line" | "plain-wordmark" | "original-wordmark"
  colored?: boolean
  className?: string
}) {
  return (
    <i
      className={cn(
        `devicon-${name}-${variant}`,
        colored && "colored",
        "inline-block",
        className
      )}
      aria-hidden="true"
    />
  )
}

/**
 * Official Flag of Nepal (SVG).
 * Uses the authentic constitutional double-pennant geometry, crimson red field, deep blue border, white moon & sun.
 */
export function NepalFlag({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-18 -5 72 88"
      className={cn("inline-block shrink-0 drop-shadow-xs", className)}
      {...props}
    >
      <defs>
        <path id="nepal-flag-shape" d="M -15,37.5735931288 h 60 L -15,0 v 80 h 60 L -15,20 z" />
        <path id="nepal-moon-ray" d="M 0.195090322016,-0.980785280403 L 0,-1.388784109750 L -0.195090322016,-0.980785280403" transform="rotate(11.25)" />
        <path id="nepal-sun-ray" d="M 0.258819045103,0.965925826289 L 0,1.576749285537 L -0.258819045103,0.965925826289" />
      </defs>
      {/* Blue Border */}
      <use href="#nepal-flag-shape" stroke="#003893" strokeWidth="5.165" />
      {/* Crimson Red Field */}
      <use href="#nepal-flag-shape" fill="#DC143C" />
      {/* White Moon and Sun Emblems */}
      <g fill="#ffffff">
        {/* Crescent Moon */}
        <path d="M -11.9502769431,23.4834957055 A 12.8400974233,12.8400974233 0 0,0 11.9502769431,23.4834957055 A 11.9502769431 11.9502769431 0 0,1 -11.9502769431,23.4834957055" />
        <g transform="translate(0 29.045) scale(5.56106)">
          <circle r="1" />
          <g id="nepal-moon-rays-right">
            <g id="nepal-moon-rays-quarter">
              <use href="#nepal-moon-ray" />
              <use href="#nepal-moon-ray" transform="rotate(11.25)" />
              <use href="#nepal-moon-ray" transform="rotate(33.75)" />
            </g>
            <use href="#nepal-moon-rays-quarter" transform="rotate(45)" />
          </g>
          <use href="#nepal-moon-rays-right" transform="scale(-1 1)" />
        </g>
        {/* 12-Rayed Sun */}
        <g transform="matrix(8.1434 0 0 8.1434 0 58.787)">
          <circle r="1" />
          <g id="nepal-sun-triad">
            <g id="nepal-sun-pair">
              <use href="#nepal-sun-ray" />
              <use href="#nepal-sun-ray" transform="rotate(180)" />
            </g>
            <use href="#nepal-sun-pair" transform="rotate(90)" />
          </g>
          <use href="#nepal-sun-triad" transform="rotate(30)" />
          <use href="#nepal-sun-triad" transform="rotate(60)" />
        </g>
      </g>
    </svg>
  )
}
