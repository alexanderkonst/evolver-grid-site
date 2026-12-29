/**
 * PackagingVideo: the author's Intro or Outro video of a packaged course (docs/templates/course-packaging.md §1).
 * Same nocookie embed and 16:9 frame as the episode player in CoursePage. Renders nothing until the id is real.
 */
import { isPackagingVideoReady, youtubeEmbedUrl } from "@/lib/coursePlayer";

const FRAME_STYLE: React.CSSProperties = {
    aspectRatio: "16 / 9",
    boxShadow: "0 8px 24px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(212, 175, 55, 0.22)",
};

const PackagingVideo = ({ youtubeId, title }: { youtubeId?: string; title: string }) => {
    if (!isPackagingVideoReady(youtubeId)) return null;
    return (
        <div className="relative w-full overflow-hidden rounded-2xl bg-black" style={FRAME_STYLE}>
            <iframe
                className="absolute inset-0 h-full w-full"
                src={youtubeEmbedUrl(youtubeId.trim())}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
            />
        </div>
    );
};

export default PackagingVideo;
