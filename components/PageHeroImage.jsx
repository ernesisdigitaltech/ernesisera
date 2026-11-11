import { supabase } from "@/lib/supabase";

export default async function PageHeroImage({ settingId, title, subtitle }) {
  // Fetch the image URL from the database
  const { data } = await supabase
    .from("site_settings")
    .select("image_url")
    .eq("id", settingId)
    .single();

  const imageUrl = data?.image_url;

  return (
    <section className="bg-ink pt-24 pb-48 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>

      {imageUrl && (
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 -mb-24 translate-y-24 z-20">
          <div className="w-full h-[250px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          </div>
        </div>
      )}
    </section>
  );
}