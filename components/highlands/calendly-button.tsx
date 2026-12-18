"use client"

import { Button } from '@/components/ui/button'
import { BOOKING_URL } from '@/content/data/offers'

interface CalendlyButtonProps {
  variant?: 'default' | 'outline' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg'
  className?: string
  children: React.ReactNode
}

const GOOGLE_CALENDAR_BOOKING_URL = BOOKING_URL


export function CalendlyButton({
  variant = 'default',
  size = 'default',
  className = '',
  children
}: CalendlyButtonProps) {
  const handleLinkClick = () => {
    // Track with Google Analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'lead', {
        event_category: 'engagement',
        event_label: 'google_calendar_booking_opened'
      })
    }

    // Track with Meta Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Lead')
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      asChild
    >
      <a
        href={GOOGLE_CALENDAR_BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleLinkClick}
      >
        {children}
      </a>
    </Button>
  )
}
