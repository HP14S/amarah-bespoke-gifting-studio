import { useState } from "react";
import { ArrowRight, MoveUpRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PHOTOS } from "@/lib/photos";
import { INSTAGRAM_URL } from "@/lib/whatsapp";

import { PhotoFigure } from "./PhotoFigure";
import { useInquiry } from "./InquiryProvider";

const GALLERY = [
  { photo: PHOTOS.studioPeony, title: "A bloom to keep", item: "Scented & Wellness Candles", alt: "Pink peony candle in a glass, handmade by House of Amarah", category: "Hand-poured candles" },
  { photo: PHOTOS.candleBouquet, title: "Flowers, with a little glow", item: "Candle Bouquet", alt: "A basket of colourful candle flowers from the studio", category: "Candle bouquets" },
  { photo: PHOTOS.studioOrange, title: "A brighter little moment", item: "Scented & Wellness Candles", alt: "Orange flower candle made by House of Amarah", category: "Hand-poured candles" },
  { photo: PHOTOS.studioTeddy, title: "Something sweet", item: "Scented & Wellness Candles", alt: "Rose teddy candle from the House of Amarah studio", category: "Little keepsakes" },
  { photo: PHOTOS.customHamper, title: "All their favourites", item: "Custom Hampers", alt: "Personalised gift hamper arranged in a presentation box", category: "Bespoke hampers" },
  { photo: PHOTOS.signatureBag, title: "Wrapped with love", item: "A bespoke gift", alt: "House of Amarah signature gift bag filled with candle flowers", category: "Made personal" },
] as const;

export function StudioGallery() {
  const [selected, setSelected] = useState<(typeof GALLERY)[number] | null>(null);
  const { openInquiry } = useInquiry();
  return (
    <section id="studio-gallery" className="border-y border-border bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-terracotta">From our studio</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Little details. <em className="text-rose">Lovely memories.</em></h2>
          </div>
          <Button asChild variant="link" className="h-auto justify-start px-0 text-foreground">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">More from the studio <MoveUpRight className="h-4 w-4" /></a>
          </Button>
        </div>
        <div className="studio-gallery-grid">
          {GALLERY.map((entry) => (
            <div key={entry.title} className="studio-gallery-item min-w-0" data-reveal>
              <Button variant="ghost" aria-label={`View ${entry.title}`} onClick={() => setSelected(entry)} className="group relative block h-auto w-full overflow-hidden rounded-none p-0 text-left hover:bg-transparent">
                <PhotoFigure photo={entry.photo} alt={entry.alt} sizes="(min-width: 1024px) 33vw, 50vw" className="studio-gallery-photo w-full" />
                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/95 text-foreground shadow-sm transition-transform motion-safe:group-hover:rotate-90"><Plus className="h-4 w-4" /></span>
              </Button>
              <p className="mt-4 text-[0.65rem] uppercase text-muted-foreground">{entry.category}</p>
              <h3 className="mt-1 text-xl leading-snug md:text-2xl">{entry.title}</h3>
            </div>
          ))}
        </div>
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-sm p-4 sm:p-6">
          {selected && <>
            <DialogTitle className="pr-8 font-serif text-2xl font-normal">{selected.title}</DialogTitle>
            <DialogDescription>{selected.category} · House of Amarah</DialogDescription>
            <img src={selected.photo.src} srcSet={selected.photo.srcSet} sizes="(min-width: 768px) 720px, 90vw" alt={selected.alt} width={selected.photo.width} height={selected.photo.height} className="max-h-[58dvh] w-full object-contain" />
            <Button className="studio-hover h-auto py-3" onClick={() => { const item = selected.item; setSelected(null); openInquiry({ item, kind: item === "Custom Hampers" ? "hamper" : "product" }); }}>Order Now <ArrowRight className="h-4 w-4" /></Button>
          </>}
        </DialogContent>
      </Dialog>
    </section>
  );
}