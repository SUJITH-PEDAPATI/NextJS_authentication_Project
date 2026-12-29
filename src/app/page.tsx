import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center px-4 py-12 font-sans">
      <main className="sakura-glass-card flex w-full max-w-3xl flex-col items-center justify-between gap-12 rounded-3xl py-16 px-8 sm:py-20 sm:px-14 sm:items-start">
        <div className="flex items-center gap-3">
          <span className="sakura-float inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200/90 to-amber-100/80 border border-white/80 shadow-sm text-rose-600 text-xl">
            ✿
          </span>
          <Image
            className="h-5 w-[100px] opacity-85"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </div>
        <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-left">
          <h1 className="max-w-md text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-[#2d1f24]">
            To get started, edit the{" "}
            <code className="rounded-lg bg-rose-100/80 border border-rose-200/70 px-2 py-0.5 font-mono text-[0.85em] text-[#9a3150]">
              page.tsx
            </code>{" "}
            file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-[#6d555e]">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-semibold text-[#c44569] hover:text-[#8e2947] transition-colors underline underline-offset-4 decoration-rose-300"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-semibold text-[#c44569] hover:text-[#8e2947] transition-colors underline underline-offset-4 decoration-rose-300"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col w-full gap-4 text-base font-medium sm:flex-row sm:w-auto">
          <a
            className="sakura-btn-primary flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 sm:w-[172px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="invert h-[14px] w-4"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className="sakura-btn-ghost flex h-12 w-full items-center justify-center rounded-full px-6 sm:w-[172px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
