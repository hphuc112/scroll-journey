import { ActOne } from "@/components/scenes/ActOne";
import { ActTwo } from "@/components/scenes/ActTwo";

export default function Home() {
  return (
    <main>
      <ActOne />
      <ActTwo />

      {/* Replace with Acts 3+ as you storyboard them. */}

      <footer className="flex h-[40vh] items-center justify-center text-sm text-(--color-muted)">
        <a
          href="https://tranhoangphucttb.dev"
          className="underline underline-offset-4"
        >
          Back to portfolio
        </a>
      </footer>
    </main>
  );
}
