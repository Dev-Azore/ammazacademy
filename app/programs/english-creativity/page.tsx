import { CurriculumPreview } from "@/components/sections/CurriculumPreview";
import { ButtonLink } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "English and creativity",
  "Explore English language, public speaking, storytelling, and creative learning at Ammaz Academy.",
);

export default function EnglishCreativityPage() {
  return (
    <div className="pt-20">
      <CurriculumPreview />
      <div className="py-16 text-center">
        <ButtonLink href="/register" size="lg">
          Enroll Your Child Today
        </ButtonLink>
      </div>
    </div>
  );
}