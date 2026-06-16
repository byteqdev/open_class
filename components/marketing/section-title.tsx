type Props = {
  title: string;
  subtitle: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mb-16 text-center">

      <h2 className="text-5xl font-black">
        {title}
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-zinc-400">
        {subtitle}
      </p>

    </div>
  );
}