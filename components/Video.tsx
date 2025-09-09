export default function Video({ src }: { src: string }) {
  return (
    <video
      className="w-full rounded-xl"
      src={src}
      controls
      preload="metadata"
    />
  );
}
