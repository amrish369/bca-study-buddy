import { BookOpenCheck } from "lucide-react";
export function StudyNotice({ hindi = false }: { hindi?: boolean }) {
  return <aside className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm" role="note">
    <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
    <div><p className="font-semibold">{hindi ? "समझकर पढ़ें, अपने शब्दों में लिखें।" : "Learn from model answers. Write in your own words."}</p>
      <p className="mt-1 text-muted-foreground">{hindi ? "ये अध्ययन सहायता हैं, आधिकारिक IGNOU उत्तर नहीं। कॉपी-पेस्ट न करें। अपने कार्यक्रम के नियम और प्रश्नपत्र से उत्तर जाँचें।" : "These are study aids, not official IGNOU answers. Do not copy-paste. Check your programme rules and the original question paper."}</p></div>
  </aside>;
}
