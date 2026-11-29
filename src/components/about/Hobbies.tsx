import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { VideoPlayer } from "@/components/about/VideoPlayer";
import { VideoCard } from "@/components/about/VideoCard";
import { prisma } from "@/lib/prisma";

type VideoData = {
  id: string;
  url: string;
  caption: string | null;
  aspectRatio: string | null;
  duration: number | null;
  category: string;
};

export async function Hobbies() {
  let videos: VideoData[] = [];
  try {
    videos = await prisma.hobbyVideo.findMany({
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    // Table may not exist yet in production
  }

  const pianoCards: VideoData[] = videos.filter((v) => v.category === "piano");
  const printCards: VideoData[] = videos.filter((v) => v.category === "3d-printing");

  return (
    <Section id="hobbies">
      <Reveal>
        <div className="flex items-center gap-2.5">
          <span className="squircle squircle-md">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
              <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" stroke="white" strokeWidth="2" />
              <path d="M12 8v4l3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[14px] font-semibold uppercase tracking-[.06em] text-[var(--text-secondary)]">Hobbies</span>
        </div>
        <h2
          className="mt-[14px] font-bold"
          style={{ fontSize: "clamp(32px, 8.5vw, 56px)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
        >
          Hobbies &amp; Interests.
        </h2>
      </Reveal>

      {pianoCards.length > 0 && (
        <HobbyCategory
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px]" aria-hidden>
              <path d="M9 18V6l11-2v12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="6.5" cy="18" r="2.5" stroke="white" strokeWidth="2" />
              <circle cx="17.5" cy="16" r="2.5" stroke="white" strokeWidth="2" />
            </svg>
          }
          title="Playing Piano"
          description="Music is how I recharge. I play piano — here are a few clips."
          videos={pianoCards}
          visualizer="piano"
        />
      )}

      {printCards.length > 0 && (
        <HobbyCategory
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px]" aria-hidden>
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
          title="3D Printing"
          description="From file to finished print — here are a few clips."
          videos={printCards}
          visualizer="layers"
        />
      )}
    </Section>
  );
}

function HobbyCategory({
  icon,
  title,
  description,
  videos,
  visualizer,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  videos: VideoData[];
  visualizer: "piano" | "layers";
}) {
  return (
    <Reveal delay={0.1}>
      <div className="mt-9 flex flex-col gap-9">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 flex-none items-center justify-center rounded-[12px]"
              style={{ background: "linear-gradient(145deg,#7a7a82,#2c2c30)" }}
            >
              {icon}
            </div>
            <h3 style={{ margin: 0, fontSize: 32, lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.025em" }}>
              {title}
            </h3>
          </div>
          <p className="max-w-[680px] text-[19px] leading-[1.45] text-[var(--text-secondary)]">{description}</p>
        </div>

        <RevealGroup className="video-card-row">
          {videos.map((video) => {
            const isWide = video.aspectRatio !== "3:4";
            return (
              <RevealItem
                key={video.id}
                className={isWide ? "video-card-item-wide" : "video-card-item-portrait"}
              >
                {video.url ? (
                  <VideoPlayer
                    src={video.url}
                    poster={video.url.startsWith("/") ? video.url.replace(/\.mp4$/, "-poster.jpg") : ""}
                    aspectRatio={isWide ? "16/9" : "3/4"}
                    duration={video.duration ?? 30}
                    tag=""
                    caption={video.caption}
                  />
                ) : (
                  <VideoCard
                    url=""
                    caption={video.caption}
                    duration={video.duration ?? 30}
                    isWide={isWide}
                    visualizer={visualizer}
                  />
                )}
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Reveal>
  );
}

