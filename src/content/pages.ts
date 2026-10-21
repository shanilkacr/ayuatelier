import type { Page } from "@/lib/commerce/types";

/** Editorial pages. Mirrors Shopify's /pages/<handle> so URLs survive the migration. */
export const pages: Page[] = [
  {
    handle: "care",
    title: "Care",
    bodyHtml: `
      <p>These are living cloths, grown and woven on the island. Treated gently they will last decades.</p>
      <h2>Handloom cotton & khadi</h2>
      <p>Hand wash cool with a mild soap, or machine wash on a wool cycle. Try not to wring. Dry flat in the shade — strong sun will lift the colour. Press on the reverse while slightly damp.</p>
      <p>You may find small slubs and irregularities in the weave. They are the mark of a hand at the loom, and they are part of what you have bought.</p>
      <h2>Silk</h2>
      <p>Dry clean, or hand wash cold with a silk detergent and no agitation. Roll in a towel to draw the water out. Press cool on the reverse.</p>
      <h2>Linen</h2>
      <p>Machine wash cool. Linen creases as it is worn — that softness is the point of it. Press while damp if you prefer a flatter finish.</p>
      <h2>Natural indigo</h2>
      <p>Wash separately for the first few washes. The colour will gentle over the years and settle into something particular to you.</p>
      <h2>Leather</h2>
      <p>Vegetable-tanned leather darkens with use. Keep it dry, feed it once a year with a neutral balm, and let it take its marks.</p>
      <h2>Repairs</h2>
      <p>If something gives way, please write to us before you give up on it. Seams are left generous precisely so a piece can be opened, altered and mended.</p>
    `,
    seo: {
      title: "Care",
      description: "How to care for handloom, khadi, silk, linen, indigo and leather.",
    },
  },
  {
    handle: "shipping-returns",
    title: "Shipping & Returns",
    bodyHtml: `
      <h2>Shipping</h2>
      <p>All pieces travel from the south of Sri Lanka, insured and tracked, within three working days of being finished. Duties and taxes on arrival are set by your country and fall to the recipient.</p>
      <h2>If something is not right</h2>
      <p>Because each piece is cut for you, and often to your measurements, we cannot take back a garment simply because it was not what you imagined — which is exactly why we confirm the cloth, the colour and the fit in writing first, and why you should ask us anything beforehand.</p>
      <p>If a piece arrives faulty, or differs from what we confirmed, write to us within fourteen days and we will put it right or remake it. We would far rather fix something than leave you with a garment you do not wear.</p>
      <h2>Alterations</h2>
      <p>The first alteration within twelve months of delivery is free, excluding shipping. Send it back and we will adjust it.</p>
    `,
    seo: {
      title: "Shipping & Returns",
      description: "How AYU ships, and what happens if something is not right.",
    },
  },
  {
    handle: "terms",
    title: "Terms & Conditions",
    bodyHtml: `
      <p>These terms cover requests placed with AYU. A request creates no obligation on either side until we have confirmed it in writing and a deposit has been received.</p>
      <h2>Orders</h2>
      <p>A confirmed order asks for half the price as a deposit. The balance falls due when the piece is finished, before it is sent. Lead times we quote are honest estimates; if anything slips, we will tell you early.</p>
      <h2>Cancellation</h2>
      <p>You may cancel without charge at any point before the cloth is cut. Once it has been cut for you, the deposit covers that cloth and the work already done, and is not refundable.</p>
      <h2>Intellectual property</h2>
      <p>The designs, images and words on this site belong to AYU.</p>
    `,
    seo: { title: "Terms & Conditions", description: "Terms covering orders placed with AYU." },
  },
  {
    handle: "privacy",
    title: "Privacy",
    bodyHtml: `
      <p>We ask only for what we need to answer your request and make your garment: your name, how to reach you, your measurements, and what you would like made.</p>
      <p>We do not sell or share any of it beyond the makers and carriers involved in your own order. Write to <a href="mailto:studio@ayu.lk">studio@ayu.lk</a> at any time and we will remove your details.</p>
    `,
    seo: { title: "Privacy", description: "What AYU collects, and why." },
  },
];
