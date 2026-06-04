"use client";

import { useActionState } from "react";
import { saveHomepage, type SaveState } from "@/lib/content-actions";
import { SiteContent } from "@/lib/content";
import ImageField from "../ImageField";

const input =
  "w-full border border-line bg-transparent px-3 py-2.5 text-sm text-white placeholder-white/35 outline-none focus:border-white/60";
const label = "mb-1 block text-[11px] uppercase tracking-[0.12em] text-muted-fg";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="font-display mb-4 text-2xl uppercase text-white">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export default function HomepageForm({ c }: { c: SiteContent }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveHomepage, {});

  return (
    <form action={action} className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-4xl uppercase text-white">Homepage</h1>
        <p className="mt-1 text-sm text-muted-fg">
          Leave any image picker empty to keep the current photo.
        </p>
      </div>

      <Section title="Campaign">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Volume label</label>
            <input name="campaign_volume" defaultValue={c.campaign.volume} className={input} />
          </div>
          <div>
            <label className={label}>Campaign name</label>
            <input name="campaign_name" defaultValue={c.campaign.name} className={input} />
          </div>
        </div>
        <div>
          <label className={label}>Announcement bar (one line each)</label>
          <textarea
            name="announcements"
            defaultValue={c.announcements.join("\n")}
            rows={3}
            className={input}
          />
        </div>
      </Section>

      <Section title="Hero">
        <ImageField name="hero_image" label="Hero background" current={c.hero.image} pos={c.positions?.hero_image} />
        <div>
          <label className={label}>Script line</label>
          <input name="hero_script" defaultValue={c.hero.script} className={input} />
        </div>
        <div>
          <label className={label}>Headline</label>
          <input name="hero_headline" defaultValue={c.hero.headline} className={input} />
        </div>
        <div>
          <label className={label}>Sub-text</label>
          <input name="hero_subtext" defaultValue={c.hero.subtext} className={input} />
        </div>
        <div>
          <label className={label}>Button text</label>
          <input name="hero_cta" defaultValue={c.hero.cta} className={input} />
        </div>
      </Section>

      <Section title="Campaign Band (two images side by side)">
        <div className="grid grid-cols-2 gap-4">
          <ImageField name="band_left" label="Left image" current={c.band.left} pos={c.positions?.band_left} />
          <ImageField name="band_right" label="Right image" current={c.band.right} pos={c.positions?.band_right} />
        </div>
        <div>
          <label className={label}>Script line</label>
          <input name="band_script" defaultValue={c.band.script} className={input} />
        </div>
        <div>
          <label className={label}>Heading</label>
          <input name="band_heading" defaultValue={c.band.heading} className={input} />
        </div>
        <div>
          <label className={label}>Button text</label>
          <input name="band_cta" defaultValue={c.band.cta} className={input} />
        </div>
      </Section>

      <Section title="Story Section">
        <ImageField name="editorial_image" label="Story image" current={c.editorial.image} pos={c.positions?.editorial_image} />
        <div>
          <label className={label}>Script line</label>
          <input name="editorial_script" defaultValue={c.editorial.script} className={input} />
        </div>
        <div>
          <label className={label}>Heading</label>
          <input name="editorial_heading" defaultValue={c.editorial.heading} className={input} />
        </div>
        <div>
          <label className={label}>Body text</label>
          <textarea name="editorial_body" defaultValue={c.editorial.body} rows={3} className={input} />
        </div>
        <div>
          <label className={label}>Button text</label>
          <input name="editorial_cta" defaultValue={c.editorial.cta} className={input} />
        </div>
      </Section>

      <Section title="Enclave Band (bottom)">
        <ImageField name="enclave_image" label="Background image" current={c.enclave.image} pos={c.positions?.enclave_image} />
        <div>
          <label className={label}>Script line</label>
          <input name="enclave_script" defaultValue={c.enclave.script} className={input} />
        </div>
        <div>
          <label className={label}>Body text</label>
          <input name="enclave_body" defaultValue={c.enclave.body} className={input} />
        </div>
        <div>
          <label className={label}>Button text</label>
          <input name="enclave_cta" defaultValue={c.enclave.cta} className={input} />
        </div>
      </Section>

      {state.error && <p className="text-sm text-sale">{state.error}</p>}

      <div className="flex items-center gap-4 border-t border-line pt-6">
        <button
          type="submit"
          disabled={pending}
          className="bg-white px-8 py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save Homepage"}
        </button>
        <a href="/admin/content" className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
          Cancel
        </a>
      </div>
    </form>
  );
}
