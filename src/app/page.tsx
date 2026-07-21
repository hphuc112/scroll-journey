import dynamic from "next/dynamic";
import { ActOne } from "@/components/scenes/ActOne";
import { ActTwo } from "@/components/scenes/ActTwo";

const ActThree = dynamic(
  () =>
    import("@/components/scenes/ActThree").then((m) => ({
      default: m.ActThree,
    })),
  { ssr: true },
);

const ActFour = dynamic(
  () =>
    import("@/components/scenes/ActFour").then((m) => ({
      default: m.ActFour,
    })),
  { ssr: true },
);

export default function Home() {
  return (
    <main>
      <ActOne />
      <ActTwo />
      <ActThree />
      <ActFour />
    </main>
  );
}
