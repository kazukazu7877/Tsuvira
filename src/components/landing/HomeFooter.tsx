export function HomeFooter() {
  return (
    <footer className="relative z-20 mx-auto w-full max-w-[78rem] border-t border-border px-6 py-8 sm:px-10 lg:px-14">
      <div className="flex flex-col items-end justify-end gap-1.5 text-right text-[13.5px] text-foreground-secondary">
        <p className="font-medium text-marine">Built by Krishiv Chhabra</p>
        <a
          href="https://www.linkedin.com/in/krishiv-chhabra-51b80b282?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-atlantic underline decoration-border-strong underline-offset-4 transition-colors duration-160 hover:text-marine hover:decoration-marine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
