export function Footer() {
  return (
    <footer id="blog" className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-black/10 px-6 py-8 text-sm text-black/50 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1 md:flex-row md:gap-10">
          <span>Version: Next.js '26 Edition</span>
          <span>Location: Raipur, India</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="underline transition-colors hover:text-black">
            Privacy Policy
          </a>
          <a href="#" className="underline transition-colors hover:text-black">
            Terms
          </a>
          <a href="#" className="underline transition-colors hover:text-black">
            Disclaimer
          </a>
        </div>
      </div>
    </footer>
  )
}
