import { Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center">
        <a href="#" className="text-lg font-bold text-foreground tracking-tight">
          스레드명함집
        </a>

        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Instagram"
          >
            <Instagram className="size-5" />
          </a>
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Threads"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.29 3.276-.862 1.074-2.12 1.725-3.74 1.936-.98.128-2.588.07-4.029-.726-1.597-.882-2.502-2.382-2.48-4.112.018-1.39.554-2.6 1.553-3.504 1.038-.94 2.502-1.459 4.237-1.502 1.282-.032 2.44.128 3.476.468-.07-.94-.296-1.688-.685-2.245-.524-.752-1.342-1.14-2.5-1.188l-.063-.002c-.918 0-2.104.275-2.94 1.34l-1.57-1.236C8.686 3.756 10.278 3.2 11.886 3.2l.08.002c1.694.065 3.02.68 3.94 1.828.82 1.021 1.276 2.407 1.36 4.12.388.164.755.355 1.098.574 1.132.72 1.987 1.69 2.472 2.802.775 1.776.853 4.592-1.353 6.75-1.848 1.81-4.094 2.628-7.277 2.65V24h.001zm-1.96-8.575c-.906.022-1.62.268-2.126.73-.544.495-.83 1.15-.83 1.893-.003 1.127.592 1.897 1.622 2.466.98.541 2.148.607 2.83.518 1.934-.253 3.19-1.335 3.63-3.128-.923-.457-2.035-.728-3.313-.728-.609 0-1.23.052-1.813.249z" />
            </svg>
          </a>
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Naver Blog"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16.273 12.845 7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727v12.845z" />
            </svg>
          </a>
        </div>

        <p className="text-xs text-muted-foreground">
          {'Copyright \u00A9 2026 스레드명함집. All rights reserved.'}
        </p>
      </div>
    </footer>
  )
}
