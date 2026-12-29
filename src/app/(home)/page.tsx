import Link from 'next/link';

const sections = [
  { title: '學習路線', description: '從初學到高階，每個階段該練什麼', href: '/docs/roadmap' },
  { title: '樂理', description: '必練音階與和弦概念、降二代五', href: '/docs/theory' },
  { title: 'J-Pop Bass', description: 'YOASOBI、ZUTOMAYO、Yorushika 的常見手法', href: '/docs/jpop' },
  { title: '曲目', description: '依曲風整理的練習與聆聽清單', href: '/docs/songs' },
  { title: '樂手', description: 'Gospel、Jazz、Funk 值得研究的 bass player', href: '/docs/players' },
  { title: '教學資源', description: '頻道、licks、教學與演奏影片', href: '/docs/resources' },
];

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-16">
      <h1 className="mb-3 text-4xl font-bold">Bass Pamphlet</h1>
      <p className="mb-6 text-lg text-fd-muted-foreground">個人 bass 練習筆記</p>
      <Link
        href="/docs"
        className="mb-12 w-fit rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
      >
        開始閱讀
      </Link>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="rounded-lg border bg-fd-card p-4 transition-colors hover:bg-fd-accent"
          >
            <h2 className="mb-1 font-semibold">{section.title}</h2>
            <p className="text-sm text-fd-muted-foreground">{section.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
