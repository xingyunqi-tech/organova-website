/**
 * Biobank 目录的示例数据。
 * 这里的产品、货号、规格均为设计验证用的占位内容，上线前需替换为真实目录（或改为从后台读取）。
 */

const IMG = '/assets/images/home-v2';

export type Tone = 'teal' | 'violet' | 'amber' | 'rose';

export type CategoryId =
  | 'tissue'
  | 'tma'
  | 'tmaEquipment'
  | 'organoid'
  | 'reagents';

export const CATEGORIES: { id: CategoryId; label: string; tone: Tone }[] = [
  { id: 'tissue', label: 'Tissue Specimens', tone: 'teal' },
  { id: 'tma', label: 'Tissue Microarrays', tone: 'teal' },
  { id: 'tmaEquipment', label: 'TMA Equipment & Consumables', tone: 'rose' },
  { id: 'organoid', label: 'Organoid Models', tone: 'amber' },
  {
    id: 'reagents',
    label: 'Organoid Reagents & Consumables',
    tone: 'violet',
  },
];

export type Availability = 'In Stock' | 'Made to Order' | 'By Request';

export interface Product {
  slug: string;
  name: string;
  catNo: string;
  category: CategoryId;
  extraTag?: { label: string; tone: Tone };
  /** 卡片上的一行规格摘要 */
  summary: string;
  image?: string;
  imageAlt?: string;
  gallery?: string[];
  placeholder?: 'flask' | 'plate';
  organ?: string;
  disease?: string;
  format: string;
  species?: 'Human' | 'Non-Human';
  availability: Availability;
  leadTime: string;
  description: string;
  overview: string;
  origin?: string;
  diagnosis?: string;
  formats: string[];
  specs: [string, string][];
  included: string[];
}

const ONCOLOGY = { label: 'Oncology', tone: 'rose' } as const;
const SPATIAL = { label: 'Spatial', tone: 'violet' } as const;

export const PRODUCTS: Product[] = [
  {
    slug: 'colorectal-adenocarcinoma-ffpe-block',
    name: 'Colorectal Adenocarcinoma FFPE Tissue Block',
    catNo: 'HT-FFPE-0102',
    category: 'tissue',
    extraTag: ONCOLOGY,
    summary: 'Human · FFPE block · Matched normal adjacent tissue available',
    image: `${IMG}/a231a.png`,
    imageAlt: 'Pink and purple stained colorectal tissue under a microscope',
    organ: 'Large Intestine / Colon',
    disease: 'Tumor',
    format: 'FFPE Blocks',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 3–5 business days',
    description:
      'Formalin-fixed, paraffin-embedded block from a surgically resected colorectal adenocarcinoma, reviewed by a pathologist and supplied with a de-identified clinical summary.',
    overview:
      'Each block is taken from a primary resection and fixed under a controlled protocol, so morphology and antigenicity hold up for histology, IHC, and nucleic acid extraction. Matched normal adjacent tissue from the same donor can be added to the same order.',
    origin: 'Colon, sigmoid',
    diagnosis: 'Adenocarcinoma, moderately differentiated',
    formats: ['FFPE block', 'FFPE section, 5 µm (set of 10)'],
    specs: [
      ['Specimen type', 'Surgical resection, primary tumor'],
      ['Donor', 'Female, 60–69 years'],
      ['Stage', 'pT3 N1 M0'],
      ['Tumor content', '≥ 60% by pathologist review'],
      ['Fixation', '10% neutral buffered formalin, 24 h'],
      ['Storage', 'Room temperature, dry'],
      ['Shipping', 'Ambient'],
    ],
    included: [
      'One FFPE tissue block',
      'H&E reference image',
      'Pathology report summary',
      'Donor clinical summary: age range, sex, stage, treatment history',
    ],
  },
  {
    slug: 'multi-organ-normal-tma-24',
    name: 'Multi-Organ Normal Tissue Microarray, 24 Cores',
    catNo: 'TMA-N24-01',
    category: 'tma',
    summary: 'Human · TMA slide · 12 organs, 2 mm cores, duplicate',
    image: `${IMG}/93466.png`,
    imageAlt: 'Grid of stained tissue microarray cores',
    disease: 'Normal',
    format: 'FFPE Slides',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 3–5 business days',
    description:
      'A 24-core microarray covering 12 normal human organs in duplicate, built for antibody validation and tissue cross-reactivity screening.',
    overview:
      'Cores are 2 mm in diameter and arranged with orientation markers, so a single slide gives a quick read on staining across major organ systems. A core map with donor details ships with every slide.',
    formats: ['Unstained slide, 5 µm', 'Set of 5 unstained slides'],
    specs: [
      ['Cores', '24 (12 organs × 2)'],
      ['Core diameter', '2 mm'],
      ['Section thickness', '5 µm'],
      ['Fixation', '10% neutral buffered formalin'],
      ['Storage', '2–8 °C, sealed'],
      ['Shipping', 'Ambient'],
    ],
    included: [
      'One unstained TMA slide',
      'Core map with organ and donor details',
      'H&E reference image',
    ],
  },
  {
    slug: 'lung-adenocarcinoma-spatial-section',
    name: 'Lung Adenocarcinoma Spatial-Ready Tissue Section',
    catNo: 'HT-SEC-0221',
    category: 'tissue',
    extraTag: SPATIAL,
    summary: 'Human · FFPE section, 5 µm · Validated for spatial assays',
    image: `${IMG}/4aafc.png`,
    imageAlt: 'Fluorescent tissue imaging showing cellular structure',
    organ: 'Lung',
    disease: 'Tumor',
    format: 'FFPE Slides',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 3–5 business days',
    description:
      'FFPE lung adenocarcinoma sections cut for spatial transcriptomics and multiplex imaging, with RNA quality checked before release.',
    overview:
      'Sections are cut fresh to order from a qualified block and mounted on the slide type your platform needs. RNA quality is measured on an adjacent section, so you know the sample is fit for spatial work before it leaves our lab.',
    origin: 'Lung, upper lobe',
    diagnosis: 'Adenocarcinoma, acinar predominant',
    formats: ['Section on charged slide', 'Section on platform-specific slide'],
    specs: [
      ['Specimen type', 'Surgical resection, primary tumor'],
      ['Section thickness', '5 µm'],
      ['RNA quality', 'DV200 ≥ 50%'],
      ['Tumor content', '≥ 50% by pathologist review'],
      ['Storage', '2–8 °C, desiccated'],
      ['Shipping', 'Cold pack'],
    ],
    included: [
      'Mounted tissue sections',
      'H&E reference image of an adjacent section',
      'RNA quality report',
    ],
  },
  {
    slug: 'colorectal-cancer-organoid-ali-pdo',
    name: 'Colorectal Cancer Organoid, ALI-PDO™',
    catNo: 'ORG-CRC-014',
    category: 'organoid',
    extraTag: ONCOLOGY,
    summary:
      'Human · Cryopreserved vial · Native tumor microenvironment retained',
    image: `${IMG}/0ec35.png`,
    imageAlt: 'Blue circular organoid models on a dark background',
    gallery: [
      `${IMG}/0ec35.png`,
      `${IMG}/d7dde.png`,
      `${IMG}/18d8f.png`,
      `${IMG}/a231a.png`,
    ],
    organ: 'Large Intestine / Colon',
    disease: 'Tumor',
    format: 'Cryopreserved Vial',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 5–7 business days',
    description:
      'Patient-derived colorectal cancer organoid established with the ALI-PDO™ method, which keeps the native tumor microenvironment alongside the epithelium. Supplied cryopreserved with a culture protocol.',
    overview:
      'This model was derived from a surgically resected primary tumor and expanded at the air–liquid interface. Tumor epithelium, stromal fibroblasts, and resident immune cells are carried through passage, so drug response can be studied in a context closer to the patient.',
    origin: 'Colon, sigmoid',
    diagnosis: 'Adenocarcinoma, moderately differentiated',
    formats: [
      'Cryopreserved vial, ≥ 1 × 10⁶ cells',
      'Assay-ready plate, 96-well',
    ],
    specs: [
      ['Model type', 'Patient-derived organoid (ALI-PDO™)'],
      ['Donor', 'Female, 60–69 years'],
      ['Stage', 'pT3 N1 M0'],
      ['Prior treatment', 'Treatment-naïve'],
      ['Key mutations', 'KRAS G12D, TP53, APC'],
      ['MSI status', 'Microsatellite stable'],
      ['Storage', 'Vapor-phase liquid nitrogen'],
      ['Shipping', 'Dry ice, temperature-monitored'],
    ],
    included: [
      'One cryopreserved vial, passage 4–6',
      'Recommended culture medium formulation and thawing protocol',
      'Lot-specific certificate of analysis',
      'Donor clinical summary: age range, sex, stage, treatment history',
    ],
  },
  {
    slug: 'pancreatic-ductal-adenocarcinoma-organoid',
    name: 'Pancreatic Ductal Adenocarcinoma Organoid',
    catNo: 'ORG-PDAC-007',
    category: 'organoid',
    extraTag: ONCOLOGY,
    summary: 'Human · Cryopreserved vial · Sequencing data available',
    image: `${IMG}/d7dde.png`,
    imageAlt: 'Circular organoid structures with glowing outlines',
    organ: 'Pancreas',
    disease: 'Tumor',
    format: 'Cryopreserved Vial',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 5–7 business days',
    description:
      'Patient-derived pancreatic ductal adenocarcinoma organoid with whole-exome and RNA sequencing data available under agreement.',
    overview:
      'Established from a treatment-naïve resection and characterized against the parent tumor. The model grows reliably in standard organoid culture and is suited to compound screening and combination studies.',
    origin: 'Pancreas, head',
    diagnosis: 'Ductal adenocarcinoma',
    formats: ['Cryopreserved vial, ≥ 1 × 10⁶ cells'],
    specs: [
      ['Model type', 'Patient-derived organoid'],
      ['Donor', 'Male, 50–59 years'],
      ['Stage', 'pT2 N1 M0'],
      ['Key mutations', 'KRAS G12V, TP53, SMAD4'],
      ['Storage', 'Vapor-phase liquid nitrogen'],
      ['Shipping', 'Dry ice, temperature-monitored'],
    ],
    included: [
      'One cryopreserved vial, passage 4–6',
      'Culture medium formulation and thawing protocol',
      'Lot-specific certificate of analysis',
    ],
  },
  {
    slug: 'ipsc-derived-cortical-neuron-model',
    name: 'iPSC-Derived Cortical Neuron Model',
    catNo: 'CEL-NEU-003',
    category: 'organoid',
    summary:
      'Human · Cryopreserved vial · For aging and neurodegeneration studies',
    image: `${IMG}/59bf6.png`,
    imageAlt: 'A fluorescent branching neural network',
    organ: 'Brain / Cerebrum',
    disease: 'Normal',
    format: 'Cryopreserved Vial',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 5–7 business days',
    description:
      'Cortical neurons differentiated from a characterized human iPSC line, supplied cryopreserved for aging and neurodegenerative disease research.',
    overview:
      'Cells recover as a mixed population of excitatory and inhibitory neurons and form active networks within three weeks of plating. The parent line is karyotyped and tested for pluripotency markers before differentiation.',
    origin: 'Induced pluripotent stem cells',
    formats: ['Cryopreserved vial, ≥ 2 × 10⁶ cells'],
    specs: [
      ['Cell type', 'Cortical neurons, mixed population'],
      ['Source', 'Human iPSC line, healthy donor'],
      ['Purity', '≥ 90% MAP2-positive'],
      ['Viability after thaw', '≥ 70%'],
      ['Storage', 'Vapor-phase liquid nitrogen'],
      ['Shipping', 'Dry ice, temperature-monitored'],
    ],
    included: [
      'One cryopreserved vial',
      'Plating and maintenance protocol',
      'Lot-specific certificate of analysis',
    ],
  },
  {
    slug: 'intestinal-organoid-growth-medium-kit',
    name: 'Intestinal Organoid Growth Medium Kit',
    catNo: 'MED-INT-500',
    category: 'reagents',
    summary: '500 mL kit · Basal medium plus supplements · Store at −20 °C',
    placeholder: 'flask',
    format: 'Kit / Consumable',
    availability: 'In Stock',
    leadTime: 'Ships in 2–3 business days',
    description:
      'Complete medium kit for establishing and maintaining human intestinal organoids, formulated to match the conditions used for our own models.',
    overview:
      'The kit separates basal medium from frozen supplements so you can prepare working medium as needed. It is the formulation our team uses to expand the colorectal models in this catalog.',
    formats: ['500 mL kit', '100 mL trial kit'],
    specs: [
      ['Volume', '500 mL complete medium'],
      ['Components', 'Basal medium, supplement A, supplement B'],
      ['Sterility', '0.2 µm filtered, mycoplasma tested'],
      ['Storage', 'Basal 2–8 °C; supplements −20 °C'],
      ['Shipping', 'Dry ice'],
    ],
    included: [
      'Basal medium, 450 mL',
      'Supplement A and supplement B',
      'Preparation protocol',
    ],
  },
  {
    slug: 'ali-culture-insert-plate-24-well',
    name: 'ALI Culture Insert Plate, 24-Well',
    catNo: 'LAB-ALI-24',
    category: 'reagents',
    summary:
      'Pack of 5 · 0.4 µm PET membrane · Sterile, tissue-culture treated',
    placeholder: 'plate',
    format: 'Kit / Consumable',
    availability: 'In Stock',
    leadTime: 'Ships in 2–3 business days',
    description:
      'Permeable insert plates for air–liquid interface culture, matched to the ALI-PDO™ workflow.',
    overview:
      'Inserts sit at a fixed height above the well, so the medium level stays consistent across the plate. The clear membrane allows brightfield imaging without removing the culture.',
    formats: ['Pack of 5 plates', 'Case of 20 plates'],
    specs: [
      ['Format', '24-well plate with inserts'],
      ['Membrane', 'PET, 0.4 µm pore'],
      ['Surface', 'Tissue-culture treated'],
      ['Sterility', 'Gamma irradiated'],
      ['Storage', 'Room temperature'],
    ],
    included: ['Five 24-well plates with inserts', 'Lids', 'Handling guide'],
  },
  {
    slug: 'skeletal-muscle-tissue-model-starter-set',
    name: 'Skeletal Muscle Tissue Model Starter Set',
    catNo: 'ORG-MSK-002',
    category: 'organoid',
    summary: 'Human · Made to Order · Includes differentiation medium',
    image: `${IMG}/145bf.png`,
    imageAlt: 'Branching tissue model structures on a dark background',
    disease: 'Normal',
    format: 'Cryopreserved Vial',
    species: 'Human',
    availability: 'Made to Order',
    leadTime: 'Prepared in 4–6 weeks',
    description:
      'Primary human myoblasts with matched differentiation medium for building contractile skeletal muscle tissue models.',
    overview:
      'The set gives you everything needed for a first run: expanded myoblasts, growth and differentiation media, and a protocol tuned to the lot. Cells are prepared to order so passage number stays low.',
    origin: 'Skeletal muscle, vastus lateralis',
    formats: ['Starter set, 2 vials plus media'],
    specs: [
      ['Cell type', 'Primary skeletal myoblasts'],
      ['Donor', 'Adult, healthy'],
      ['Passage', 'P2–P3'],
      ['Storage', 'Vapor-phase liquid nitrogen; media −20 °C'],
      ['Shipping', 'Dry ice, temperature-monitored'],
    ],
    included: [
      'Two cryopreserved vials',
      'Growth medium and differentiation medium',
      'Lot-specific protocol',
    ],
  },
  {
    slug: 'breast-carcinoma-tma-60',
    name: 'Breast Carcinoma Tissue Microarray, 60 Cores',
    catNo: 'TMA-BR60-02',
    category: 'tma',
    extraTag: ONCOLOGY,
    summary: 'Human · TMA slide · 30 cases in duplicate, receptor status known',
    image: `${IMG}/93466.png`,
    imageAlt: 'Grid of stained tissue microarray cores',
    organ: 'Breast',
    disease: 'Tumor',
    format: 'FFPE Slides',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 3–5 business days',
    description:
      'A 60-core breast carcinoma array covering 30 cases in duplicate, annotated with ER, PR, and HER2 status.',
    overview:
      'Cases span the main molecular subtypes, which makes the array useful for biomarker prevalence studies and antibody validation in a single run.',
    formats: ['Unstained slide, 5 µm', 'Set of 5 unstained slides'],
    specs: [
      ['Cores', '60 (30 cases × 2)'],
      ['Core diameter', '1.5 mm'],
      ['Annotation', 'ER, PR, HER2, grade, stage'],
      ['Storage', '2–8 °C, sealed'],
      ['Shipping', 'Ambient'],
    ],
    included: [
      'One unstained TMA slide',
      'Core map with case annotation',
      'H&E reference image',
    ],
  },
  {
    slug: 'hepatocellular-carcinoma-fresh-frozen-tissue',
    name: 'Hepatocellular Carcinoma Fresh Frozen Tissue',
    catNo: 'HT-FF-0310',
    category: 'tissue',
    extraTag: ONCOLOGY,
    summary: 'Human · Fresh frozen · Snap-frozen within 30 minutes',
    image: `${IMG}/a231a.png`,
    imageAlt: 'Stained human tissue viewed under a microscope',
    organ: 'Liver',
    disease: 'Tumor',
    format: 'Fresh-Frozen Tissue',
    species: 'Human',
    availability: 'Made to Order',
    leadTime: 'Sourced in 3–5 weeks',
    description:
      'Snap-frozen hepatocellular carcinoma tissue for proteomic, metabolomic, and nucleic acid studies.',
    overview:
      'Tissue is frozen within 30 minutes of resection to limit degradation. Specimens are sourced against your criteria, so tell us the stage, etiology, and mass you need.',
    origin: 'Liver, right lobe',
    diagnosis: 'Hepatocellular carcinoma',
    formats: ['Fresh frozen, ≥ 200 mg', 'Fresh frozen, ≥ 500 mg'],
    specs: [
      ['Specimen type', 'Surgical resection, primary tumor'],
      ['Ischemia time', '≤ 30 minutes'],
      ['Storage', '−80 °C'],
      ['Shipping', 'Dry ice, temperature-monitored'],
    ],
    included: [
      'One fresh frozen specimen',
      'Pathology report summary',
      'Donor clinical summary',
    ],
  },
  {
    slug: 'normal-colon-ffpe-block',
    name: 'Normal Colon FFPE Tissue Block',
    catNo: 'HT-FFPE-0150',
    category: 'tissue',
    summary: 'Human · FFPE block · Normal adjacent, matched donors available',
    image: `${IMG}/a231a.png`,
    imageAlt: 'Stained colon tissue viewed under a microscope',
    organ: 'Large Intestine / Colon',
    disease: 'Tumor-Adjacent',
    format: 'FFPE Blocks',
    species: 'Human',
    availability: 'In Stock',
    leadTime: 'Ships in 3–5 business days',
    description:
      'Normal adjacent colon tissue taken at least 5 cm from the tumor margin, for use as a matched control.',
    overview:
      'Blocks are confirmed tumor-free by a pathologist. Where the tumor block from the same donor is in stock, the two can be ordered as a matched pair.',
    origin: 'Colon, sigmoid',
    formats: ['FFPE block', 'FFPE section, 5 µm (set of 10)'],
    specs: [
      ['Specimen type', 'Surgical resection, normal adjacent'],
      ['Distance from tumor', '≥ 5 cm'],
      ['Fixation', '10% neutral buffered formalin, 24 h'],
      ['Storage', 'Room temperature, dry'],
      ['Shipping', 'Ambient'],
    ],
    included: ['One FFPE tissue block', 'H&E reference image'],
  },
  {
    slug: 'mouse-intestinal-organoid-line',
    name: 'Mouse Intestinal Organoid Line',
    catNo: 'ORG-MSI-001',
    category: 'organoid',
    summary: 'Mouse · Cryopreserved vial · Wild-type C57BL/6',
    image: `${IMG}/0ec35.png`,
    imageAlt: 'Circular organoid models on a dark background',
    disease: 'Normal',
    format: 'Cryopreserved Vial',
    species: 'Non-Human',
    availability: 'In Stock',
    leadTime: 'Ships in 5–7 business days',
    description:
      'Wild-type mouse small intestinal organoids for method development and control experiments.',
    overview:
      'A fast-growing reference line that buds within days of thawing. Useful for setting up culture and assay conditions before moving to patient-derived models.',
    origin: 'Small intestine, C57BL/6',
    formats: ['Cryopreserved vial'],
    specs: [
      ['Model type', 'Adult stem cell–derived organoid'],
      ['Strain', 'C57BL/6, wild-type'],
      ['Storage', 'Vapor-phase liquid nitrogen'],
      ['Shipping', 'Dry ice'],
    ],
    included: ['One cryopreserved vial', 'Thawing and passage protocol'],
  },
  {
    slug: 'basement-membrane-matrix-gfr',
    name: 'Basement Membrane Matrix, Growth Factor Reduced',
    catNo: 'MED-BMM-010',
    category: 'reagents',
    summary: '10 mL · Lot-tested for organoid culture · Store at −20 °C',
    placeholder: 'flask',
    format: 'Kit / Consumable',
    availability: 'In Stock',
    leadTime: 'Ships in 2–3 business days',
    description:
      'Growth factor–reduced basement membrane matrix, lot-tested for dome formation and organoid outgrowth.',
    overview:
      'Every lot is qualified with one of our own organoid lines before release, so you are not left testing matrix lots yourself.',
    formats: ['10 mL vial', '5 × 10 mL'],
    specs: [
      ['Volume', '10 mL'],
      ['Protein concentration', '8–12 mg/mL, lot-specific'],
      ['Storage', '−20 °C; thaw on ice'],
      ['Shipping', 'Dry ice'],
    ],
    included: ['One 10 mL vial', 'Lot-specific certificate of analysis'],
  },
  {
    slug: 'organoid-cryopreservation-medium',
    name: 'Organoid Cryopreservation Medium',
    catNo: 'MED-CRY-100',
    category: 'reagents',
    summary: '100 mL · Serum-free, ready to use · Store at 2–8 °C',
    placeholder: 'flask',
    format: 'Kit / Consumable',
    availability: 'Made to Order',
    leadTime: 'Prepared in 2 weeks',
    description:
      'Serum-free freezing medium for banking organoids and primary cells.',
    overview:
      'Ready to use straight from the bottle. Formulated to protect three-dimensional structures through a controlled-rate freeze.',
    formats: ['100 mL bottle'],
    specs: [
      ['Volume', '100 mL'],
      ['Formulation', 'Serum-free, contains DMSO'],
      ['Storage', '2–8 °C'],
      ['Shipping', 'Cold pack'],
    ],
    included: ['One 100 mL bottle', 'Freezing protocol'],
  },
  {
    slug: 'manual-tissue-microarrayer',
    name: 'Manual Tissue Microarrayer',
    catNo: 'TMA-EQ-0100',
    category: 'tmaEquipment',
    summary: 'Benchtop arrayer · 0.6–2.0 mm punches · Recipient block holder',
    placeholder: 'plate',
    format: 'Equipment',
    availability: 'By Request',
    leadTime: 'Lead time confirmed by quote',
    description:
      'Benchtop instrument for building tissue microarrays from FFPE donor blocks.',
    overview:
      'A manual arrayer for laboratories that construct their own tissue microarrays. Punch sizes are interchangeable, and the recipient block holder keeps core spacing consistent across the array.',
    formats: ['Arrayer with 1.0 mm punch set', 'Arrayer with full punch set'],
    specs: [
      ['Punch sizes', '0.6, 1.0, 1.5, 2.0 mm'],
      ['Block type', 'Standard FFPE cassettes'],
      ['Operation', 'Manual'],
      ['Storage', 'Room temperature'],
    ],
    included: ['Arrayer base', 'Punch set', 'User guide'],
  },
  {
    slug: 'tma-recipient-block-mold-set',
    name: 'TMA Recipient Block Mold Set',
    catNo: 'TMA-CN-0210',
    category: 'tmaEquipment',
    summary: 'Set of 4 molds · 24, 60, 96, and 150 cores · Reusable',
    placeholder: 'plate',
    format: 'Kit / Consumable',
    availability: 'In Stock',
    leadTime: 'Ships in 2–3 business days',
    description:
      'Reusable molds for casting paraffin recipient blocks with pre-formed core positions.',
    overview:
      'Each mold casts a recipient block with evenly spaced holes, so donor cores can be placed without drilling. The set covers the most common array layouts.',
    formats: ['Set of 4 molds', 'Single mold'],
    specs: [
      ['Layouts', '24, 60, 96, and 150 cores'],
      ['Core diameter', '1.0–2.0 mm depending on layout'],
      ['Material', 'Silicone'],
      ['Storage', 'Room temperature'],
    ],
    included: ['Four molds', 'Casting guide'],
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getCategory(id: CategoryId) {
  // CATEGORIES 覆盖了 CategoryId 的全部取值
  return CATEGORIES.find(
    (category) => category.id === id,
  ) as (typeof CATEGORIES)[number];
}

export function getRelated(product: Product, limit = 4) {
  const sameCategory = PRODUCTS.filter(
    (item) => item.slug !== product.slug && item.category === product.category,
  );
  const sameOrgan = PRODUCTS.filter(
    (item) =>
      item.slug !== product.slug &&
      item.category !== product.category &&
      product.organ &&
      item.organ === product.organ,
  );
  const rest = PRODUCTS.filter(
    (item) =>
      item.slug !== product.slug &&
      !sameCategory.includes(item) &&
      !sameOrgan.includes(item),
  );
  return [...sameOrgan, ...sameCategory, ...rest].slice(0, limit);
}

export const FACETS = [
  { key: 'organ', label: 'Tissue / Organ' },
  { key: 'disease', label: 'Tissue Status' },
  { key: 'format', label: 'Format' },
  { key: 'species', label: 'Species' },
  { key: 'availability', label: 'Availability' },
] as const;

export type FacetKey = (typeof FACETS)[number]['key'];

/** 1218 文档给出的组织名称（按字母排序），Tissue / Organ 筛选框内滚动显示 */
export const TISSUES = [
  'Adrenal Gland',
  'Bladder',
  'Blood Vessel / Endothelium',
  'Brain / Cerebrum',
  'Brain / Cerebellum',
  'Brain Stem',
  'Breast',
  'Eye (Whole Globe)',
  'Fallopian Tube',
  'Femur / Bone Marrow',
  'Heart / Atrium',
  'Heart / Ventricle',
  'Kidney',
  'Large Intestine / Cecum',
  'Large Intestine / Colon',
  'Large Intestine / Rectum',
  'Liver',
  'Lung',
  'Lymph Node',
  'Muscle (Quadriceps)',
  'Ovary',
  'Pancreas',
  'Parotid Gland',
  'Peripheral Nerve',
  'Pituitary',
  'Placenta',
  'Prostate',
  'Skin (Full Thickness)',
  'Small Intestine / Duodenum',
  'Small Intestine / Jejunum',
  'Small Intestine / Ileum',
  'Spinal Cord',
  'Spleen',
  'Stomach',
  'Testes',
  'Thymus',
  'Thyroid',
  'Tonsil',
  'Ureter',
  'Uterus / Cervix',
  'Uterus / Endometrium',
];

/**
 * 文档为 All Products 指定的固定筛选项。组织类目（all / tissue / tma）下完整列出，
 * 其余类目只显示当前数据里实际出现的选项。
 */
export const FIXED_OPTIONS: Record<FacetKey, string[]> = {
  organ: TISSUES,
  disease: ['Normal', 'Tumor', 'Non-Tumor Disease', 'Tumor-Adjacent'],
  format: [
    'FFPE Blocks',
    'FFPE Slides',
    'Frozen OCT Blocks',
    'Frozen OCT Slides',
    'Fresh-Frozen Tissue',
    'Fresh-Vitrified Tissue',
  ],
  species: ['Human', 'Non-Human'],
  availability: ['In Stock', 'Made to Order', 'By Request'],
};
