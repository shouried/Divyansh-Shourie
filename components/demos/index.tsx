import type { DemoId } from "@/content/work";
import { StrideDemo } from "./stride-onboarding";
import { CreatrDemo } from "./creatr-prompt";
import { BloqDemo } from "./bloq-tokens";
import { CreatrStudio } from "./creatr-studio";
import { StrideDesktop, StrideStudio } from "./stride-studio";

/** One living interface per case study. */
export function Demo({ id, mini = false }: { id: DemoId; mini?: boolean }) {
  if (id === "stride") return <StrideDemo mini={mini} />;
  if (id === "creatr") return <CreatrDemo mini={mini} />;
  if (id === "creatr-studio") return <CreatrStudio />;
  if (id === "stride-studio") return <StrideStudio />;
  if (id === "stride-desktop") return <StrideDesktop />;
  return <BloqDemo mini={mini} />;
}
