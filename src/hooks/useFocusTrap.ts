'use client'

import { RefObject, useEffect, useRef } from 'react'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'

/**
 * Standard modal/dialog accessibility behavior, shared across every
 * dialog in the app (Gallery lightbox, Music album modal, Stem Vault
 * preview): while `active`,
 *
 * 1. moves focus into the dialog (the first focusable element, or the
 *    dialog container itself if it has none) so keyboard/screen-reader
 *    users land inside it immediately rather than on whatever was
 *    focused on the page behind it,
 * 2. traps Tab/Shift+Tab cycling within the dialog's focusable elements
 *    so Tab can't silently escape to the page behind a modal backdrop,
 * 3. calls `onClose` on Escape,
 * 4. restores focus to whatever was focused before the dialog opened,
 *    once it closes.
 *
 * None of the three existing dialogs had all four of these before this
 * pass -- the Gallery lightbox had Escape + arrow-key nav but no trap or
 * focus restore, and the Music album modal had none of the four at all.
 */
export function useFocusTrap(containerRef: RefObject<HTMLElement | null>, active: boolean, onClose: () => void) {
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!active) return
    const container = containerRef.current
    if (!container) return

    previouslyFocused.current = document.activeElement as HTMLElement | null

    const getFocusable = () => Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))

    // Defer by a frame: the dialog's content (e.g. the close button) may
    // not be attached yet in the same tick this effect fires.
    const focusFrame = requestAnimationFrame(() => {
      const focusable = getFocusable()
      ;(focusable[0] ?? container).focus()
    })

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key !== 'Tab') return

      const focusable = getFocusable()
      if (focusable.length === 0) {
        e.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const current = document.activeElement

      if (e.shiftKey && current === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && current === last) {
        e.preventDefault()
        first.focus()
      } else if (!container.contains(current)) {
        // Focus somehow ended up outside the dialog (e.g. a programmatic
        // focus() elsewhere) -- pull it back in rather than letting Tab
        // continue from wherever it landed.
        e.preventDefault()
        first.focus()
      }
    }
    container.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(focusFrame)
      container.removeEventListener('keydown', onKeyDown)
      previouslyFocused.current?.focus?.()
    }
  }, [active, containerRef, onClose])
}
