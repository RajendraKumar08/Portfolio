export default function About() {
  return (
    <div className="about space-y-4">
      <p>
        I&apos;m a frontend-focused developer who enjoys building beautiful,
        accessible interfaces. I work with React, Next.js, TypeScript and CSS.
      </p>
      <p>
        I also work as a video editor and content creator, crafting Instagram
        reels, event highlights, and short-form visual stories with a clean,
        engaging style.
      </p>
      <p>
        Currently available for freelance and full-time opportunities — open to
        collaboration in both development and editing work.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <a
          href="https://www.instagram.com/rajendra_parmar_08/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-2 text-sm font-medium text-pink-200 transition hover:border-pink-400 hover:text-white"
        >
          Instagram Profile
        </a>
      </div>
    </div>
  )
}
