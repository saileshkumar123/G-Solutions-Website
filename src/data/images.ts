const files = import.meta.glob<string>('../assets/images/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Alt text for every photo. Each entry has a matching `<name>-640` and `<name>-1024` WebP file. */
const altText = {
  hero: 'A pharmacy lecturer and a student reviewing research pages together in a laboratory',
  welcome: 'A mentor pointing out the next step on a student’s laptop at a study table',
  about: 'A mentor in discussion with three students around a library table',
  services: 'A prepared report, laptop graph, notebook and laboratory flask on a desk',
  'academic-projects': 'Hands sketching a project plan with molecular structures in a notebook',
  'research-publication': 'A researcher marking corrections on a printed manuscript beside a laptop',
  'scientific-documentation': 'Gloved hands placing a cuvette into a UV spectrophotometer',
  'educational-resources': 'An open textbook, handwritten notes, flash cards and a molecular model',
  printing: 'Navy hardbound theses with gold spine lines beside a spiral-bound report',
  'pharmacy-projects': 'A pharmacy student weighing powder on an analytical balance',
  pharmacognosy: 'Medicinal leaves, turmeric, dried roots and extract vials beside a mortar and pestle',
  literature: 'A research scholar organising journals with coloured page tabs in a library',
  dissolution: 'A tablet dissolution apparatus with glass vessels and tablets in a dish',
  'poster-presentation': 'A student presenting a scientific poster to two listeners',
  binding: 'Hands fitting a navy hard cover onto a printed thesis at a workbench',
  departments: 'Four pharmacy students in white coats talking in a college corridor',
  'why-choose-us': 'An adviser explaining a document to a postgraduate student across a table',
  'how-it-works': 'A student taking notes during an online video consultation',
  contact: 'Hands typing an enquiry on a phone beside a notebook and a cup of tea',
  'academic-integrity': 'A researcher recording observations by hand in a laboratory notebook',
} as const;

export type ImageName = keyof typeof altText;

export function getImage(name: ImageName) {
  const small = files[`../assets/images/${name}-640.webp`];
  const large = files[`../assets/images/${name}-1024.webp`];
  if (!small || !large) throw new Error(`Missing image files for "${name}"`);
  return { src: large, srcSet: `${small} 640w, ${large} 1024w`, alt: altText[name] };
}
