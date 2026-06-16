type Props = {
  videoUrl: string;
};

export default function CoursePreview({
  videoUrl,
}: Props) {
  return (
    <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03]">

      <div className="aspect-video">

        <iframe
          src={videoUrl}
          className="h-full w-full"
          allowFullScreen
        />

      </div>

    </div>
  );
}