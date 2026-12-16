/* ==========================================================================
   MAMTA ENTERPRISES — Multi-Page Motion, Collections & PHP Enquiry Client
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'mamta_enquiry_styles_v2';

  /* ------------------------------------------------------------------------
     1. COMPLETE 50-STYLE CATALOGUE (ACTUAL VERIFIED PDF ASSETS)
     ------------------------------------------------------------------------ */
  const STYLES = [
    // WOMEN'S WEAR (Pages 10–12 — 10 High-Res Cutouts)
    { id: 'ME-W01', title: 'Floral Halter Cord Set', category: 'women', subCategory: 'Cord Sets – Rayon', fabric: 'Rayon', wash: 'Soft Finish', description: 'Halter-neck floral printed rayon cord set finished with white crochet lace trim and coordinated straight trousers.', image: 'assets/images/collections/women/coord-pink-halter.png', cutout: true, lookbook: true },
    { id: 'ME-W02', title: 'Mustard Botanical Cord Set', category: 'women', subCategory: 'Cord Sets – Rayon', fabric: 'Rayon', wash: 'Soft Finish', description: 'Collared button-down botanical printed rayon tunic paired with matching tailored trousers.', image: 'assets/images/collections/women/coord-mustard-botanical.png', cutout: true, lookbook: true },
    { id: 'ME-W03', title: 'Paisley Peplum Cord Set', category: 'women', subCategory: 'Cord Sets – Rayon', fabric: 'Rayon', wash: 'Soft Finish', description: 'Puff-sleeve paisley printed rayon peplum top with tie-sleeve detailing paired with black trousers.', image: 'assets/images/collections/women/coord-paisley-peplum.png', cutout: true, lookbook: true },
    { id: 'ME-W04', title: 'Maroon Motif Peplum Cord Set', category: 'women', subCategory: 'Cord Sets – Rayon', fabric: 'Rayon', wash: 'Soft Finish', description: 'Deep maroon ethnic motif sleeveless peplum top with contrast piping and coordinated tapered trousers.', image: 'assets/images/collections/women/coord-maroon-ethnic.png', cutout: true, lookbook: true },
    { id: 'ME-W05', title: 'Aqua Floral Tiered Long Dress', category: 'women', subCategory: 'Long Dresses – Rayon Printed', fabric: 'Rayon Printed', wash: 'Soft Drape Finish', description: 'Aqua-blue floral printed V-neck tiered long dress crafted in breathable printed rayon.', image: 'assets/images/collections/women/dress-aqua-floral-maxi.png', cutout: true, lookbook: true },
    { id: 'ME-W06', title: 'Coral Rose Puff-Sleeve Long Dress', category: 'women', subCategory: 'Long Dresses – Rayon Printed', fabric: 'Rayon Printed', wash: 'Soft Drape Finish', description: 'Ivory and coral floral printed tiered long dress featuring puff sleeves and a shaped bodice.', image: 'assets/images/collections/women/dress-coral-rose-maxi.png', cutout: true, lookbook: true },
    { id: 'ME-W07', title: 'Taupe Floral Wrap Midi Dress', category: 'women', subCategory: 'Long Dresses – Rayon Printed', fabric: 'Rayon Printed', wash: 'Soft Drape Finish', description: 'Earthy taupe floral printed wrap dress accented with fine trim along neckline, cuffs, and hem.', image: 'assets/images/collections/women/dress-taupe-wrap-midi.png', cutout: true, lookbook: true },
    { id: 'ME-W08', title: 'Blush Pink Piped Night Suit', category: 'women', subCategory: 'Night Suits – Cotton Slub', fabric: 'Cotton Slub', wash: 'Soft Finish', description: 'Notch-collar short-sleeve night suit crafted in breathable cotton slub with contrast piping.', image: 'assets/images/collections/women/nightsuit-baby-pink.png', cutout: true, lookbook: true },
    { id: 'ME-W09', title: 'Dusty Rose Classic Night Suit', category: 'women', subCategory: 'Night Suits – Cotton Slub', fabric: 'Cotton Slub', wash: 'Soft Finish', description: 'Collared button-down pocket top and relaxed full-length trouser night suit in cotton slub.', image: 'assets/images/collections/women/nightsuit-dusty-rose.png', cutout: true, lookbook: true },
    { id: 'ME-W10', title: 'Ice Blue Mandarin Night Suit', category: 'women', subCategory: 'Night Suits – Cotton Slub', fabric: 'Cotton Slub', wash: 'Soft Finish', description: 'Ice-blue mandarin-collar long-sleeve tunic paired with wide-leg cotton slub lounge pants.', image: 'assets/images/collections/women/nightsuit-ice-blue.png', cutout: true, lookbook: true },

    // KIDS' WEAR — GIRLS PARTY, CASUAL, ETHNIC, TOPS & BOTTOMS (Pages 7 & 9 — 18 Styles)
    { id: 'ME-G01', title: 'White Embroidered Tulle Party Dress', category: 'kids', subCategory: 'Party Wear – Girls', fabric: 'Embroidered Mesh & Tulle', wash: 'Finished Garment', description: 'Sleeveless white girls party dress featuring floral bodice embroidery and layered tulle flare.', image: 'assets/images/collections/girls/white-embroidered-tulle-dress.jpg', cutout: false },
    { id: 'ME-G02', title: 'White Pleated Bodice Party Dress', category: 'kids', subCategory: 'Party Wear – Girls', fabric: 'Pleated Woven & Tulle', wash: 'Finished Garment', description: 'Ivory girls occasion dress built with a finely pleated bodice and full layered tulle skirt.', image: 'assets/images/collections/girls/white-pleated-party-dress.jpg', cutout: false },
    { id: 'ME-G03', title: 'Burgundy Corduroy Pinafore Dress', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Cotton Corduroy', wash: 'Garment Wash', description: 'Deep burgundy corduroy pinafore dungaree dress finished with metallic buckle straps and bib pocket.', image: 'assets/images/collections/girls/burgundy-corduroy-pinafore.jpg', cutout: false },
    { id: 'ME-G04', title: 'Denim Ruffle-Sleeve Jumpsuit', category: 'kids', subCategory: 'Casual Wear – Girls', fabric: 'Soft Chambray Denim', wash: 'Soft Finish', description: 'Button-front chambray jumpsuit featuring scalloped ruffle shoulders and tie waist belt.', image: 'assets/images/collections/girls/denim-ruffle-jumpsuit.jpg', cutout: false },
    { id: 'ME-G05', title: 'Floral Printed Summer Jumpsuit', category: 'kids', subCategory: 'Casual Wear – Girls', fabric: 'Printed Cotton Woven', wash: 'Soft Finish', description: 'All-over floral printed sleeveless jumpsuit with ruffled neckline.', image: 'assets/images/collections/girls/floral-printed-jumpsuit.jpg', cutout: false },
    { id: 'ME-G06', title: 'Striped Embroidered Playsuit', category: 'kids', subCategory: 'Casual Wear – Girls', fabric: 'Yarn-Dyed Cotton Stripe', wash: 'Soft Finish', description: 'Striped romper detailed with floral chest embroidery, flutter sleeves, and knotted belt.', image: 'assets/images/collections/girls/striped-embroidered-romper.jpg', cutout: false },
    { id: 'ME-G07', title: 'Indigo Embroidered Bell-Sleeve Dress', category: 'kids', subCategory: 'Ethnic & Casual – Girls', fabric: 'Soft Indigo Denim', wash: 'Soft Wash', description: 'Indigo dress highlighted with symmetrical floral shoulder embroidery and flared bell sleeves.', image: 'assets/images/collections/girls/indigo-floral-bell-dress.jpg', cutout: false },
    { id: 'ME-G08', title: 'Pink Schiffli Eyelet Top', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Cotton Schiffli', wash: 'Soft Finish', description: 'Bright pink all-over eyelet embroidered top with elasticated ruffle neckline.', image: 'assets/images/collections/girls/pink-eyelet-schiffli-top.jpg', cutout: false },
    { id: 'ME-G09', title: 'Mint Ruffled Woven Tunic', category: 'kids', subCategory: 'Casual Wear – Girls', fabric: 'Woven Viscose', wash: 'Soft Finish', description: 'Pastel mint long-sleeve tunic finished with vertical shoulder ruffle trims.', image: 'assets/images/collections/girls/mint-ruffled-tunic.jpg', cutout: false },
    { id: 'ME-G10', title: 'Pink Tiered Ruffle Party Dress', category: 'kids', subCategory: 'Party Wear – Girls', fabric: 'Woven Cotton', wash: 'Finished Garment', description: 'Sleeveless pink party dress structured with four cascading woven ruffle tiers.', image: 'assets/images/collections/girls/pink-tiered-party-dress.jpg', cutout: false },
    { id: 'ME-G11', title: 'Blue Striped Button Ruffle Shirt', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Yarn-Dyed Cotton', wash: 'Soft Finish', description: 'Blue pinstripe woven shirt with shoulder flutter trims and gathered peplum hem.', image: 'assets/images/collections/girls/blue-striped-ruffle-shirt.jpg', cutout: false },
    { id: 'ME-G12', title: 'White Eyelet Scalloped Skirt', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Cotton Schiffli Embroidery', wash: 'Finished Garment', description: 'White woven skirt finished with botanical eyelet embroidery along a scalloped hem.', image: 'assets/images/collections/girls/white-eyelet-skirt.jpg', cutout: false },
    { id: 'ME-G13', title: 'Pink Schiffli Ruffle Peplum Top', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Cotton Schiffli', wash: 'Soft Finish', description: 'Sleeveless eyelet embroidered pink top with wing ruffles and pleated peplum hem.', image: 'assets/images/collections/girls/pink-ruffle-peplum-top.jpg', cutout: false },
    { id: 'ME-G14', title: 'Red Velvet Lace-Collar Dress', category: 'kids', subCategory: 'Party Wear – Girls', fabric: 'Velvet & Lace Trim', wash: 'Finished Garment', description: 'Festive red velvet dress finished with an ivory lace collar, cuffs, and hem lace.', image: 'assets/images/collections/girls/red-velvet-collar-dress.jpg', cutout: false },
    { id: 'ME-G15', title: 'Lilac Botanical Cropped Shirt', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Printed Cotton Woven', wash: 'Soft Finish', description: 'Lilac leaf-print cropped casual shirt with chest patch pockets and drawstring hem.', image: 'assets/images/collections/girls/lilac-botanical-crop-shirt.jpg', cutout: false },
    { id: 'ME-G16', title: 'Lavender One-Shoulder Eyelet Top', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Cotton Rib & Eyelet Trim', wash: 'Soft Finish', description: 'Ribbed pastel lavender top finished with an asymmetric eyelet ruffle neckline.', image: 'assets/images/collections/girls/lavender-one-shoulder-top.jpg', cutout: false },
    { id: 'ME-G17', title: 'Light Blue Denim Belted Skirt', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Cotton Denim', wash: 'Garment Wash', description: 'A-line light-indigo denim skirt with paneled seams and woven waist belt.', image: 'assets/images/collections/girls/denim-belted-skirt.jpg', cutout: false },
    { id: 'ME-G18', title: 'Pastel Pink Cargo Joggers', category: 'kids', subCategory: 'Tops & Bottoms – Girls', fabric: 'Cotton Twill', wash: 'Garment Wash', description: 'Pastel pink casual joggers with side cargo pockets and elasticated cuffs.', image: 'assets/images/collections/girls/pastel-pink-cargo-joggers.jpg', cutout: false },

    // KNITS COLLECTION (Pages 13, 14, 22, 23 — 8 Styles)
    { id: 'ME-K01', title: 'Washed Ribbed High-Neck Top', category: 'knits', subCategory: 'Knits Garments – Top', fabric: '100% Cotton Terry Black / Rib', wash: 'Vintage Wash', description: 'High-neck snap-collar ribbed knitted top crafted in 100% cotton terry black/rib.', image: 'assets/images/collections/knits/terry-rib-highneck-top.jpg', cutout: false },
    { id: 'ME-K02', title: 'Washed Botanical Pocket Knit Top', category: 'knits', subCategory: 'Knits Garments – Top', fabric: '100% Cotton Terry Black / Rib', wash: 'Vintage Wash', description: 'Long-sleeve knitted top featuring tonal washed texture and front pouch pocket.', image: 'assets/images/collections/knits/terry-washed-pocket-top.jpg', cutout: false },
    { id: 'ME-K03', title: 'Taupe Quilted-Pocket Knit Hoodie', category: 'knits', subCategory: 'Knits Garments – Pullover', fabric: '100% Cotton Terry', wash: 'Soft Finish', description: 'Snap-placket hooded pullover detailed with a quilted front pouch pocket.', image: 'assets/images/collections/knits/terry-taupe-quilted-hoodie.jpg', cutout: false },
    { id: 'ME-K04', title: 'Washed Charcoal Terry Shirt', category: 'knits', subCategory: 'Knits Garments – Shirt', fabric: '100% Cotton Terry Black', wash: 'Vintage Wash', description: 'Structured button-front knitted shirt in washed 100% cotton terry black with flap chest pockets.', image: 'assets/images/collections/knits/terry-black-washed-overshirt.jpg', cutout: false },
    { id: 'ME-K05', title: 'Berry Raw-Seam Fleece Hoodie', category: 'knits', subCategory: 'Knits Garments – Fleece', fabric: 'Cotton Fleece + B 1x1', wash: 'Garment Wash', description: 'Berry-wine cotton fleece hooded sweatshirt with raw-seam panels and curved pockets.', image: 'assets/images/collections/knits/fleece-berry-rawseam-hoodie.jpg', cutout: false },
    { id: 'ME-K06', title: 'Slate Distressed-Hem Fleece Crew', category: 'knits', subCategory: 'Knits Garments – Fleece', fabric: 'Cotton Fleece + B 1x1', wash: 'Garment Wash', description: 'Drop-shoulder slate grey cotton fleece crewneck finished with raw-edge layered hem.', image: 'assets/images/collections/knits/fleece-slate-distressed-crew.jpg', cutout: false },
    { id: 'ME-K07', title: 'Turquoise Tie-Dye Waffle Hoodie', category: 'knits', subCategory: 'Knits Garments – Waffle', fabric: 'Cotton Waffle + Rib 1x1', wash: 'Tie-Dye Wash', description: 'Turquoise spiral tie-dye pullover hoodie constructed in cotton waffle with 1x1 rib trims.', image: 'assets/images/collections/knits/waffle-turquoise-tiedye-hoodie.jpg', cutout: false },
    { id: 'ME-K08', title: 'Magenta Tie-Dye Waffle Crewneck', category: 'knits', subCategory: 'Knits Garments – Waffle', fabric: 'Cotton Waffle + Rib 1x1', wash: 'Tie-Dye Wash', description: 'Magenta spiral tie-dye raglan pullover crafted in textured cotton waffle with 1x1 rib.', image: 'assets/images/collections/knits/waffle-magenta-tiedye-crew.jpg', cutout: false },

    // MEN'S WEAR (Pages 15–21 — 14 Styles)
    { id: 'ME-M01', title: 'Teal Geometric-Trim Piqué Polo', category: 'men', subCategory: 'Men’s Polos – Cotton PK', fabric: 'Cotton PK / Cotton Rib', wash: 'Finished Garment', description: 'Teal cotton piqué polo shirt accented with geometric shoulder print and rib collar.', image: 'assets/images/collections/mens/polo-teal-pique.jpg', cutout: false },
    { id: 'ME-M02', title: 'Mint Contrast-Tipped Pocket Polo', category: 'men', subCategory: 'Men’s Polos – Cotton PK', fabric: 'Cotton PK / Cotton Rib', wash: 'Finished Garment', description: 'Mint open-placket cotton piqué polo with contrast-tipped rib collar, cuffs, and chest pocket.', image: 'assets/images/collections/mens/polo-mint-contrast.jpg', cutout: false },
    { id: 'ME-M03', title: 'Indigo Shibori Tie-Dye Shirt', category: 'men', subCategory: 'Men’s Shirts – 100% Cotton', fabric: '100% Cotton', wash: 'Tie-Dye', description: 'Horizontal indigo tie-dye short-sleeve casual shirt in 100% cotton.', image: 'assets/images/collections/mens/shirt-indigo-shibori.jpg', cutout: false },
    { id: 'ME-M04', title: 'Indigo Vertical Tie-Dye Shirt', category: 'men', subCategory: 'Men’s Shirts – 100% Cotton', fabric: '100% Cotton', wash: 'Tie-Dye', description: 'Vertical indigo streak tie-dye short-sleeve shirt crafted in 100% cotton.', image: 'assets/images/collections/mens/shirt-indigo-streak.jpg', cutout: false },
    { id: 'ME-M05', title: 'Cloud-Wash Indigo Shirt (Front)', category: 'men', subCategory: 'Men’s Shirts – 100% Cotton', fabric: '100% Cotton', wash: 'Cloud Tie-Dye', description: 'All-over indigo marble wash short-sleeve casual shirt in 100% cotton.', image: 'assets/images/collections/mens/shirt-cloudwash-front.jpg', cutout: false },
    { id: 'ME-M06', title: 'Cloud-Wash Indigo Shirt (Back)', category: 'men', subCategory: 'Men’s Shirts – 100% Cotton', fabric: '100% Cotton', wash: 'Cloud Tie-Dye', description: 'Back yoke detail of our 100% cotton indigo cloud-wash short-sleeve shirt.', image: 'assets/images/collections/mens/shirt-cloudwash-back.jpg', cutout: false },
    { id: 'ME-M07', title: 'Black Half-Zip Striped Pullover', category: 'men', subCategory: 'Men’s Knits – Rib & Y/D Jersey', fabric: 'Cotton Rib 1x1 + Y/D Jersey', wash: 'Soft Finish', description: 'Black quarter-zip mock-neck knit pullover with yarn-dyed striped sleeve panels.', image: 'assets/images/collections/mens/knit-black-halfzip.jpg', cutout: false },
    { id: 'ME-M08', title: 'Slate Raglan Contrast-Hem Henley', category: 'men', subCategory: 'Men’s Knits – Rib & Y/D Jersey', fabric: 'Cotton Rib 1x1 + Y/D Jersey', wash: 'Soft Finish', description: 'Slate blue raglan long-sleeve henley accented with yarn-dyed striped rib hem and cuffs.', image: 'assets/images/collections/mens/knit-slate-raglan-henley.jpg', cutout: false },
    { id: 'ME-M09', title: 'Olive Cotton Slub Henley', category: 'men', subCategory: 'Men’s Knits – Cotton Slub Jersey', fabric: 'Cotton Slub Jersey + Rib 1x1', wash: 'Garment Wash', description: 'Olive long-sleeve henley crafted in cotton slub jersey with 1x1 rib trims.', image: 'assets/images/collections/mens/henley-olive-slub.jpg', cutout: false },
    { id: 'ME-M10', title: 'Charcoal Washed Slub Henley', category: 'men', subCategory: 'Men’s Knits – Cotton Slub Jersey', fabric: 'Cotton Slub Jersey + Rib 1x1', wash: 'Vintage Wash', description: 'Washed charcoal black cotton slub jersey henley with tonal placket buttons.', image: 'assets/images/collections/mens/henley-charcoal-mineral.jpg', cutout: false },
    { id: 'ME-M11', title: 'Caramel Enzyme-Wash Rib Henley', category: 'men', subCategory: 'Men’s Knits – Enzyme Wash', fabric: 'Cotton Rib 1x1', wash: 'Enzyme Wash', description: 'Caramel mandarin-collar henley manufactured in enzyme-washed 1x1 cotton rib.', image: 'assets/images/collections/mens/henley-caramel-enzyme.jpg', cutout: false },
    { id: 'ME-M12', title: 'Sage Contrast-Stitch Rib Henley', category: 'men', subCategory: 'Men’s Knits – Enzyme Wash', fabric: 'Cotton Rib 1x1', wash: 'Enzyme Wash', description: 'Sage enzyme-washed cotton rib 1x1 henley highlighted with contrast flatlock seams.', image: 'assets/images/collections/mens/henley-sage-contrast.jpg', cutout: false },
    { id: 'ME-M13', title: 'Grey Melange Contrast-Seam Henley', category: 'men', subCategory: 'Men’s Knits – Grey Melange', fabric: 'Cotton Grey Melange', wash: 'Soft Finish', description: 'Light grey melange long-sleeve henley finished with dark contrast seam stitching.', image: 'assets/images/collections/mens/henley-grey-melange.jpg', cutout: false },
    { id: 'ME-M14', title: 'Oat Melange Contrast-Collar Henley', category: 'men', subCategory: 'Men’s Knits – Grey Melange', fabric: 'Cotton Grey Melange', wash: 'Soft Finish', description: 'Oat melange knit henley featuring dark rib collar, jacquard shoulder detail, and contrast stitching.', image: 'assets/images/collections/mens/henley-oat-melange.jpg', cutout: false }
  ];

  /* ------------------------------------------------------------------------
     2. 5-STAGE QUALITY WORKFLOW DATA (VERIFIED FROM PDF PAGE 6)
     ------------------------------------------------------------------------ */
  const QUALITY_STAGES = [
    {
      kicker: 'Stage 01 — Pre-Production',
      title: 'Pre-Production',
      summary: 'Research, style-wise pre-production meetings, and feasibility checks completed before cutting begins.',
      image: 'assets/images/real/merchandising-sample-room.jpg',
      alt: 'Pre-production sample review and merchandising studio at Mamta Enterprises',
      points: [
        'Extensive R & D to maintain consistent quality alongside high production efficiency.',
        'Style-wise PP (Pre-Production) Meeting setting up checkpoints and inspection points prior to bulk start.',
        'Detailed PPM conducted with all concerned production staff and shop-floor workers.',
        'Major technical issues are resolved upfront to ensure each style is completely production-viable.'
      ]
    },
    {
      kicker: 'Stage 02 — Fabric Store',
      title: 'Fabric Store',
      summary: '100% incoming fabric verification to prevent raw-material defects from entering production.',
      image: 'assets/images/facility/fabric-embroidery-craft.jpg',
      alt: 'Base fabric checking using the four-point inspection system',
      points: [
        '100% fabric checking using the internationally recognized Four-Point Inspection System.',
        'Following all necessary quality management systems across fabric verification and storage.'
      ]
    },
    {
      kicker: 'Stage 03 — Cutting',
      title: 'Cutting',
      summary: 'CAD-assisted fabric utilization paired with controlled relaxation to protect dimensional stability.',
      image: 'assets/images/real/cutting-table-blue.jpg',
      alt: 'Long fabric spreading and cutting table at Mamta Enterprises',
      points: [
        'Latest CAD software deployed to ensure maximum utilization of fabric and pattern accuracy.',
        'Fabric relaxation process with panel washing to arrest shrinkage and spiralling.'
      ]
    },
    {
      kicker: 'Stage 04 — Stitching',
      title: 'Stitching',
      summary: 'Inline and end-line verification supported by specialized machinery and auditor feedback loops.',
      image: 'assets/images/real/endline-qc-floor.jpg',
      alt: 'End Line No. 2 stitching and quality checking floor at Mamta Enterprises',
      points: [
        'In-line checking points combined with 100% end-line checking across sewing lines.',
        'Equipment-assisted deskilling processes to maintain consistent seam and construction quality.',
        'Direct feedback from Auditors so defects are controlled from the very first stage.'
      ]
    },
    {
      kicker: 'Stage 05 — Finishing',
      title: 'Finishing',
      summary: 'Complete style checking guides and independent internal audits certifying every shipment.',
      image: 'assets/images/facility/quality-inspection-line.jpg',
      alt: 'Independent finishing quality inspection line applying 2.5 AQL standards',
      points: [
        'Complete Checking Guide for each style outlining procedures and critical points for the workforce.',
        'Independent Audit Team inspecting finished goods to 2.5 AQL standards.',
        'Strong Independent Internal Audit Team certifying quality for every shipment.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     3. CROSS-PAGE ENQUIRY STYLE BRIEF (LOCALSTORAGE)
     ------------------------------------------------------------------------ */
  function loadSavedIds() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveIds(ids) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (_) {}
  }

  function addStyleToBrief(id) {
    const ids = loadSavedIds();
    if (!ids.includes(id)) {
      ids.push(id);
      saveIds(ids);
    }
    syncBriefIndicators();
  }

  function removeStyleFromBrief(id) {
    saveIds(loadSavedIds().filter((x) => x !== id));
    syncBriefIndicators();
  }

  function syncBriefIndicators() {
    const ids = loadSavedIds();
    const count = ids.length;
    document.querySelectorAll('[data-brief-count]').forEach((el) => {
      el.textContent = String(count);
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });

    const dock = document.getElementById('brief-dock');
    const dockText = document.getElementById('brief-dock-text');
    if (dock && dockText) {
      dockText.textContent = `${count} style reference${count === 1 ? '' : 's'} attached to your enquiry`;
      dock.classList.toggle('visible', count > 0);
    }
    renderEnquiryChips();
  }

  /* ------------------------------------------------------------------------
     4. HOME HERO SCROLL-CHOREOGRAPHED 3D STUDIO TRIPTYCH
     ------------------------------------------------------------------------ */
  function initHeroScrollChoreography() {
    const track = document.getElementById('hero-scroll-track');
    const bgType = document.getElementById('hero-bg-type');
    const phase1 = document.getElementById('hero-phase-1');
    const phase2 = document.getElementById('hero-phase-2');
    const plate = document.getElementById('studio-backdrop-plate');
    const figLeft = document.getElementById('hero-fig-left');
    const figCenter = document.getElementById('hero-fig-center');
    const figRight = document.getElementById('hero-fig-right');
    const scrollFill = document.getElementById('hero-scroll-fill');
    const studio = document.getElementById('hero-3d-studio');

    if (!track || !figCenter) return;

    const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (e0, e1, x) => {
      const t = clamp((x - e0) / (e1 - e0));
      return t * t * (3 - 2 * t);
    };

    let targetP = 0, currP = 0, targetMx = 0, targetMy = 0, currMx = 0, currMy = 0;

    function updateTarget() {
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      targetP = scrollable <= 0 || window.innerWidth <= 900 ? 0 : clamp(-rect.top / scrollable, 0, 1);
    }

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget);

    if (studio && !window.matchMedia('(pointer: coarse)').matches) {
      window.addEventListener('pointermove', (e) => {
        targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
      });
    }

    updateTarget();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function frame() {
      const ease = reduced ? 1 : 0.1;
      currP += (targetP - currP) * ease;
      currMx += (targetMx - currMx) * 0.06;
      currMy += (targetMy - currMy) * 0.06;

      const p = currP;
      const isDesktop = window.innerWidth > 900;

      if (bgType) {
        const shiftX = lerp(0, -14, p) - currMx * 1.4;
        bgType.style.transform = `translate(calc(-50% + ${shiftX}%), -50%) scale(${lerp(1, 1.12, p).toFixed(3)})`;
      }

      if (isDesktop && phase1 && phase2) {
        const out1 = smoothstep(0.14, 0.45, p);
        phase1.style.opacity = String((1 - out1).toFixed(3));
        phase1.style.transform = `translate3d(0, ${(-out1 * 48).toFixed(1)}px, 0)`;
        phase1.style.pointerEvents = out1 > 0.6 ? 'none' : 'auto';

        const in2 = smoothstep(0.4, 0.72, p);
        phase2.style.opacity = String(in2.toFixed(3));
        phase2.style.transform = `translateY(calc(-50% + ${((1 - in2) * 44).toFixed(1)}px))`;
        phase2.setAttribute('aria-hidden', in2 < 0.4 ? 'true' : 'false');
      } else if (phase1) {
        phase1.style.opacity = '1';
        phase1.style.transform = 'none';
      }

      if (plate) {
        plate.style.transform = `translateZ(-130px) rotateX(${(lerp(2, -3, p) - currMy * 2.5).toFixed(2)}deg) rotateY(${(lerp(-4, 6.5, p) + currMx * 3.5).toFixed(2)}deg) scale(${lerp(0.96, 1.06, p).toFixed(3)})`;
      }

      const spread = isDesktop ? lerp(116, 200, p) : 82;
      const sideZ = lerp(-95, 22, p);
      const sideRY = lerp(22, 6, p);
      const sideSc = lerp(0.86, 0.99, p);
      const sideOp = lerp(0.84, 1, p);

      if (figLeft) {
        figLeft.style.transform = `translate3d(${(-spread + currMx * -10).toFixed(1)}px, ${lerp(12, 0, p).toFixed(1)}px, ${sideZ.toFixed(1)}px) rotateY(${(sideRY + currMx * 4).toFixed(2)}deg) scale(${sideSc.toFixed(3)})`;
        figLeft.style.opacity = String(sideOp.toFixed(3));
      }
      if (figCenter) {
        figCenter.style.transform = `translate3d(${(currMx * 12).toFixed(1)}px, ${lerp(0, -14, p).toFixed(1)}px, ${lerp(65, 118, p).toFixed(1)}px) rotateY(${(currMx * 5.5 + lerp(0, -4, p)).toFixed(2)}deg) scale(${lerp(1, 1.05, p).toFixed(3)})`;
      }
      if (figRight) {
        figRight.style.transform = `translate3d(${(spread + currMx * -10).toFixed(1)}px, ${lerp(12, 0, p).toFixed(1)}px, ${sideZ.toFixed(1)}px) rotateY(${(-sideRY + currMx * 4).toFixed(2)}deg) scale(${sideSc.toFixed(3)})`;
        figRight.style.opacity = String(sideOp.toFixed(3));
      }
      if (scrollFill) scrollFill.style.width = `${(p * 100).toFixed(1)}%`;

      requestAnimationFrame(frame);
    }
    frame();
  }

  /* ------------------------------------------------------------------------
     5. MULTI-SECTION CONTINUOUS SCROLL STORYTELLING ENGINE
     ------------------------------------------------------------------------ */
  function initScrollEngine() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    const scrollXEls = Array.from(document.querySelectorAll('[data-scroll-x]'));
    const scaleEls = Array.from(document.querySelectorAll('[data-scroll-scale]'));
    const lineEls = Array.from(document.querySelectorAll('[data-scroll-line]'));

    const revealEls = document.querySelectorAll('.reveal, .scroll-curtain');
    if ('IntersectionObserver' in window && !reduced) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const delay = Number(entry.target.dataset.delay || 0);
            if (delay > 0) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Animated Counters ([data-count])
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length && 'IntersectionObserver' in window && !reduced) {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || '';
            const start = performance.now();
            const duration = 1250;
            function tick(now) {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              el.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`;
              if (t < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            cio.unobserve(el);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((c) => cio.observe(c));
    }

    if (reduced) {
      lineEls.forEach((el) => { el.style.width = '100%'; });
      return;
    }

    let ticking = false;
    function update() {
      ticking = false;
      const vh = window.innerHeight;
      const mobile = window.innerWidth <= 900;

      for (const el of parallaxEls) {
        if (mobile) { el.style.transform = ''; continue; }
        const speed = parseFloat(el.dataset.parallax) || 0;
        const r = el.getBoundingClientRect();
        const offset = (r.top + r.height * 0.5 - vh * 0.5) / vh;
        el.style.transform = `translate3d(0, ${(offset * speed * 85).toFixed(1)}px, 0)`;
      }

      for (const el of scrollXEls) {
        const speed = parseFloat(el.dataset.scrollX) || 0;
        const r = el.getBoundingClientRect();
        const p = Math.max(-0.2, Math.min(1.2, (vh - r.top) / (vh + r.height)));
        el.style.transform = `translate3d(${((p - 0.5) * speed * 180).toFixed(1)}px, 0, 0)`;
      }

      for (const el of scaleEls) {
        const r = el.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.72)));
        const eased = 1 - Math.pow(1 - p, 3);
        el.style.transform = `scale(${(0.945 + eased * 0.055).toFixed(4)})`;
      }

      for (const el of lineEls) {
        const r = el.parentElement.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh * 0.86 - r.top) / (vh * 0.55)));
        el.style.width = `${(p * 100).toFixed(1)}%`;
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ------------------------------------------------------------------------
     6. STICKY MANUFACTURING SCROLL JOURNEY (MANUFACTURING PAGE)
     ------------------------------------------------------------------------ */
  function initStickyManufacturingJourney() {
    const cards = Array.from(document.querySelectorAll('.mfg-stage-card'));
    const img = document.getElementById('sticky-mfg-img');
    const titleEl = document.getElementById('sticky-mfg-title');
    const stepEl = document.getElementById('sticky-mfg-step');
    if (!cards.length || !img) return;

    let activeIndex = -1;

    function activate(idx) {
      if (idx === activeIndex || !cards[idx]) return;
      activeIndex = idx;
      const card = cards[idx];
      cards.forEach((c, i) => c.classList.toggle('is-active', i === idx));

      const nextSrc = card.dataset.image;
      const nextAlt = card.dataset.alt || '';
      const nextTitle = card.dataset.title || '';
      const nextStep = card.dataset.step || '';

      if (titleEl) titleEl.textContent = nextTitle;
      if (stepEl) stepEl.textContent = nextStep;

      if (nextSrc && !img.src.endsWith(nextSrc)) {
        img.classList.add('fading');
        setTimeout(() => {
          img.src = nextSrc;
          img.alt = nextAlt;
          img.classList.remove('fading');
        }, 180);
      }
    }

    cards.forEach((card, idx) => {
      card.addEventListener('click', () => activate(idx));
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = cards.indexOf(entry.target);
              if (idx !== -1) activate(idx);
            }
          });
        },
        { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
      );
      cards.forEach((c) => io.observe(c));
    }

    activate(0);
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE 3D WHITE-STUDIO LOOKBOOK
     ------------------------------------------------------------------------ */
  function initLookbook3D() {
    const track = document.getElementById('lookbook-track');
    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');
    const counter = document.getElementById('lb-counter');
    if (!track) return;

    const items = STYLES.filter((s) => s.lookbook);
    let current = 0;

    track.innerHTML = items
      .map(
        (item, idx) => `
        <article class="lookbook-slide" data-idx="${idx}" data-id="${item.id}" role="button" tabindex="0" aria-label="Inspect ${item.title}">
          <div class="lookbook-img-box">
            <img src="${item.image}" alt="${item.title} — ${item.fabric}" loading="lazy" />
          </div>
          <div class="lookbook-caption">
            <div>
              <span class="lookbook-cat">${item.subCategory}</span>
              <h3 class="lookbook-title">${item.title}</h3>
            </div>
            <span class="lookbook-ref">${item.id}</span>
          </div>
        </article>
      `
      )
      .join('');

    const slides = Array.from(track.querySelectorAll('.lookbook-slide'));

    function layout() {
      const total = slides.length;
      slides.forEach((slide, i) => {
        let offset = i - current;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        const abs = Math.abs(offset);
        const isCenter = offset === 0;
        slide.style.transform = `translate3d(${offset * 248}px, 0, ${-abs * 150 + (isCenter ? 40 : 0)}px) rotateY(${-offset * 22}deg) scale(${isCenter ? 1.02 : Math.max(0.74, 1 - abs * 0.12)})`;
        slide.style.opacity = String(abs > 3 ? 0 : Math.max(0.32, 1 - abs * 0.25));
        slide.style.zIndex = String(20 - abs);
        slide.style.pointerEvents = abs > 2 ? 'none' : 'auto';
        slide.classList.toggle('is-center', isCenter);
      });
      if (counter) counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }

    function step(delta) {
      current = (current + delta + slides.length) % slides.length;
      layout();
    }

    slides.forEach((slide, idx) => {
      slide.addEventListener('click', () => {
        if (idx === current) openStyleModal(items[idx].id);
        else { current = idx; layout(); }
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));

    let startX = null;
    track.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    track.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      startX = null;
    });

    layout();
  }

  /* ------------------------------------------------------------------------
     8. COLLECTIONS PAGE FILTERABLE CATALOGUE (5 CATEGORIES, 50 STYLES)
     ------------------------------------------------------------------------ */
  let activeCategory = 'all';

  function renderArchive() {
    const grid = document.getElementById('archive-grid');
    if (!grid) return;

    const list = activeCategory === 'all' ? STYLES : STYLES.filter((s) => s.category === activeCategory);

    grid.innerHTML = list
      .map(
        (s, idx) => `
        <article class="style-card reveal" data-delay="${(idx % 4) * 55}" data-id="${s.id}" role="button" tabindex="0" aria-label="View details for ${s.title}">
          <div class="style-media ${s.cutout ? 'is-cutout' : ''}">
            <span class="style-ref-tag">${s.id}</span>
            <img src="${s.image}" alt="${s.title} — ${s.fabric}" loading="lazy" />
            <span class="style-hover-cta">Inspect Details &amp; Enquire</span>
          </div>
          <div class="style-info">
            <span class="style-fabric">${s.fabric}</span>
            <h3 class="style-name">${s.title}</h3>
            <p class="style-sub">${s.subCategory}</p>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('.style-card').forEach((card) => {
      requestAnimationFrame(() => card.classList.add('is-visible'));
      card.addEventListener('click', () => openStyleModal(card.dataset.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openStyleModal(card.dataset.id);
        }
      });
    });
  }

  function initArchiveControls() {
    const grid = document.getElementById('archive-grid');
    if (!grid) return;

    const tabs = document.querySelectorAll('.archive-tab');
    const gridBtn = document.getElementById('view-grid-btn');
    const runwayBtn = document.getElementById('view-runway-btn');
    const lookbookPanel = document.getElementById('lookbook-panel');

    function setMode(mode) {
      const isRunway = mode === 'runway';
      if (gridBtn) gridBtn.classList.toggle('active', !isRunway);
      if (runwayBtn) runwayBtn.classList.toggle('active', isRunway);
      grid.classList.toggle('is-hidden-mode', isRunway);
      if (lookbookPanel) lookbookPanel.classList.toggle('is-visible-mode', isRunway);
    }

    if (gridBtn) gridBtn.addEventListener('click', () => setMode('grid'));
    if (runwayBtn) runwayBtn.addEventListener('click', () => setMode('runway'));

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('cat');
    if (initialCat && Array.from(tabs).some((t) => t.dataset.category === initialCat)) {
      activeCategory = initialCat;
      tabs.forEach((t) => t.classList.toggle('active', t.dataset.category === initialCat));
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        setMode('grid');
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeCategory = tab.dataset.category || 'all';
        renderArchive();
      });
    });

    renderArchive();
  }

  /* ------------------------------------------------------------------------
     9. 3D SPECIFICATION MODAL
     ------------------------------------------------------------------------ */
  let activeModalStyle = null;

  function openStyleModal(styleId) {
    const style = STYLES.find((s) => s.id === styleId);
    const modal = document.getElementById('style-modal');
    if (!style || !modal) return;

    activeModalStyle = style;
    document.getElementById('modal-img').src = style.image;
    document.getElementById('modal-img').alt = style.title;
    document.getElementById('modal-ref').textContent = `STYLE REF · ${style.id}`;
    document.getElementById('modal-title').textContent = style.title;
    document.getElementById('modal-desc').textContent = style.description;
    document.getElementById('modal-cat').textContent = style.subCategory;
    document.getElementById('modal-fabric').textContent = style.fabric;
    document.getElementById('modal-wash').textContent = style.wash;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeStyleModal() {
    const modal = document.getElementById('style-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initStyleModal() {
    const modal = document.getElementById('style-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('modal-close');
    const viewer = document.getElementById('modal-viewer');
    const plate = document.getElementById('modal-3d-plate');
    const enquireBtn = document.getElementById('modal-enquire-btn');
    const addBriefBtn = document.getElementById('modal-add-brief-btn');
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');

    closeBtn.addEventListener('click', closeStyleModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeStyleModal(); });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeStyleModal(); });

    if (viewer && plate) {
      viewer.addEventListener('pointermove', (e) => {
        const r = viewer.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        plate.style.transform = `rotateX(${(-ny * 16).toFixed(2)}deg) rotateY(${(nx * 20).toFixed(2)}deg)`;
      });
      viewer.addEventListener('pointerleave', () => {
        plate.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    if (enquireBtn) {
      enquireBtn.addEventListener('click', () => {
        if (activeModalStyle) addStyleToBrief(activeModalStyle.id);
        window.location.href = 'contact.html';
      });
    }

    if (addBriefBtn) {
      addBriefBtn.addEventListener('click', () => {
        if (activeModalStyle) {
          addStyleToBrief(activeModalStyle.id);
          addBriefBtn.textContent = 'Added to Brief';
          setTimeout(() => { addBriefBtn.textContent = '+ Add to Brief'; }, 1400);
        }
      });
    }

    function stepModal(dir) {
      if (!activeModalStyle) return;
      const idx = STYLES.findIndex((s) => s.id === activeModalStyle.id);
      openStyleModal(STYLES[(idx + dir + STYLES.length) % STYLES.length].id);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => stepModal(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepModal(1));
  }

  /* ------------------------------------------------------------------------
     10. 5-STAGE QUALITY WORKFLOW MATRIX (QUALITY PAGE)
     ------------------------------------------------------------------------ */
  function initQualityMatrix() {
    const tabs = document.querySelectorAll('.q-tab');
    const kicker = document.getElementById('q-kicker');
    const title = document.getElementById('q-title');
    const summary = document.getElementById('q-summary');
    const list = document.getElementById('q-list');
    const stageImg = document.getElementById('q-stage-img');
    if (!tabs.length || !list) return;

    function selectStage(idx) {
      const stage = QUALITY_STAGES[idx];
      if (!stage) return;
      tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
      kicker.textContent = stage.kicker;
      title.textContent = stage.title;
      summary.textContent = stage.summary;
      if (stageImg && stage.image) {
        stageImg.src = stage.image;
        stageImg.alt = stage.alt || stage.title;
      }
      list.innerHTML = stage.points
        .map((pt) => `<li><span class="mark" aria-hidden="true">&#8212;</span><span>${pt}</span></li>`)
        .join('');
    }

    tabs.forEach((tab, idx) => tab.addEventListener('click', () => selectStage(idx)));
    selectStage(0);
  }

  /* ------------------------------------------------------------------------
     11. REAL PHP ENQUIRY FORM INTEGRATION (CSRF + INLINE VALIDATION + AJAX)
     ------------------------------------------------------------------------ */
  function renderEnquiryChips() {
    const bar = document.getElementById('selected-styles-bar');
    const wrap = document.getElementById('selected-styles-chips');
    const brief = document.getElementById('enq-message');
    if (!bar || !wrap) return;

    const matched = loadSavedIds().map((id) => STYLES.find((s) => s.id === id)).filter(Boolean);
    if (!matched.length) {
      bar.classList.remove('has-items');
      wrap.innerHTML = '';
      return;
    }

    bar.classList.add('has-items');
    wrap.innerHTML = matched
      .map(
        (s) => `<span class="style-chip">${s.id}: ${s.title} <button type="button" data-remove-id="${s.id}" aria-label="Remove ${s.title}">&times;</button></span>`
      )
      .join('');

    wrap.querySelectorAll('button[data-remove-id]').forEach((btn) => {
      btn.addEventListener('click', () => removeStyleFromBrief(btn.dataset.removeId));
    });

    if (brief && !brief.value.trim()) {
      brief.value = `Reference styles for bulk manufacturing enquiry: ${matched.map((s) => `${s.id} (${s.title} – ${s.fabric})`).join('; ')}.`;
    }
  }

  function initContactEnquiryForm() {
    const form = document.getElementById('enquiry-form');
    const statusBox = document.getElementById('form-status');
    const submitBtn = document.getElementById('enq-submit-btn');
    const csrfInput = document.getElementById('enq-csrf');
    if (!form || !statusBox || !submitBtn) return;

    renderEnquiryChips();

    // Fetch live CSRF token from PHP backend (when served on PHP server)
    if (csrfInput && window.location.protocol.startsWith('http')) {
      fetch('api/csrf-token.php', { credentials: 'same-origin' })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && data.token) csrfInput.value = data.token;
        })
        .catch(() => {});
    }

    function setFieldError(id, msg) {
      const input = document.getElementById(id);
      if (!input) return;
      const field = input.closest('.field');
      const err = field ? field.querySelector('.field-error') : null;
      if (field) field.classList.toggle('has-error', Boolean(msg));
      if (err) err.textContent = msg || '';
    }

    function validate() {
      let valid = true;
      const checks = [
        ['enq-name', (v) => v.length >= 2, 'Please enter your full name.'],
        ['enq-company', (v) => v.length >= 2, 'Please enter your company or brand name.'],
        ['enq-email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid business email address.'],
        ['enq-phone', (v) => v.replace(/[^0-9+]/g, '').length >= 7, 'Please enter a valid phone number.'],
        ['enq-country', (v) => v.length >= 2, 'Please enter your country.'],
        ['enq-category', (v) => v.length > 0, 'Please select a product category.'],
        ['enq-quantity', (v) => v.length > 0, 'Please select an estimated order quantity.'],
        ['enq-message', (v) => v.length >= 10, 'Please provide at least 10 characters describing your requirements.']
      ];

      checks.forEach(([id, fn, msg]) => {
        const el = document.getElementById(id);
        const val = el ? el.value.trim() : '';
        if (!fn(val)) {
          setFieldError(id, msg);
          valid = false;
        } else {
          setFieldError(id, '');
        }
      });

      return valid;
    }

    // Clear inline error as user corrects input
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => setFieldError(el.id, ''));
    });

    let isSubmitting = false;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      statusBox.className = 'form-status-box';
      statusBox.textContent = '';

      if (!validate()) {
        statusBox.textContent = 'Please review the highlighted fields before submitting your enquiry.';
        statusBox.classList.add('show', 'is-error');
        return;
      }

      isSubmitting = true;
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Enquiry...';

      const styleRefs = loadSavedIds()
        .map((id) => STYLES.find((s) => s.id === id))
        .filter(Boolean)
        .map((s) => `${s.id} (${s.title})`)
        .join(', ');

      const payload = new FormData(form);
      payload.set('attached_styles', styleRefs);

      try {
        const response = await fetch(form.getAttribute('action') || 'api/submit-enquiry.php', {
          method: 'POST',
          body: payload,
          credentials: 'same-origin',
          headers: { Accept: 'application/json' }
        });

        let result = null;
        try {
          result = await response.json();
        } catch (_) {
          result = null;
        }

        if (response.ok && result && result.ok === true) {
          statusBox.innerHTML = `<strong>Enquiry Submitted Successfully.</strong><br />${result.message || 'Thank you for contacting Mamta Enterprises. Our merchandising team in Noida will review your requirements and respond shortly.'}`;
          statusBox.classList.add('show');
          form.reset();
          saveIds([]);
          syncBriefIndicators();
          if (result.next_csrf && csrfInput) csrfInput.value = result.next_csrf;
        } else {
          // Server returned validation or mail delivery error — preserve all entered data!
          const errMsg = (result && result.error)
            ? result.error
            : 'The enquiry server could not accept the submission. Please verify PHP/SMTP hosting is active or reach us directly on +91 9457213893.';
          statusBox.innerHTML = `<strong>Unable to Submit Enquiry</strong><br />${errMsg} Your entered details have been preserved—you may try again or contact us directly at <a href="tel:+919457213893" style="text-decoration: underline; font-weight: 600;">+91 9457213893</a>.`;
          statusBox.classList.add('show', 'is-error');
          if (result && result.field_errors) {
            Object.entries(result.field_errors).forEach(([fieldId, msg]) => setFieldError(fieldId, msg));
          }
        }
      } catch (_) {
        // Network or non-PHP static environment — never fake success, preserve data!
        statusBox.innerHTML = `<strong>Enquiry Endpoint Unavailable</strong><br />This page is currently running without an active PHP server to process <code>/api/submit-enquiry.php</code>. Your form data has been preserved. Once deployed on PHP hosting (see <code>MAIL_SETUP.md</code>), submissions will deliver automatically. For immediate enquiries, please call <a href="tel:+919457213893" style="text-decoration: underline; font-weight: 600;">+91 9457213893</a> or message us on WhatsApp.`;
        statusBox.classList.add('show', 'is-error');
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. INTERACTIVE FACTORY FLOOR WALKTHROUGH REEL (HOME PAGE)
     ------------------------------------------------------------------------ */
  function initFactoryReel() {
    const reel = document.getElementById('factory-reel');
    if (!reel) return;

    const slides = Array.from(reel.querySelectorAll('.reel-slide'));
    const thumbs = Array.from(reel.querySelectorAll('.reel-thumb'));
    const kickerEl = document.getElementById('reel-kicker');
    const titleEl = document.getElementById('reel-title');
    const prevBtn = document.getElementById('reel-prev');
    const nextBtn = document.getElementById('reel-next');
    const toggleBtn = document.getElementById('reel-toggle');

    let index = 0;
    let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = null;

    function show(idx) {
      index = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
      thumbs.forEach((t, i) => t.classList.toggle('is-active', i === index));
      const active = slides[index];
      if (kickerEl) kickerEl.textContent = active.dataset.kicker || '';
      if (titleEl) titleEl.textContent = active.dataset.title || '';
    }

    function restart() {
      clearInterval(timer);
      if (playing) {
        timer = setInterval(() => show(index + 1), 4500);
      }
      if (toggleBtn) toggleBtn.textContent = playing ? 'Pause' : 'Play';
    }

    thumbs.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        show(i);
        restart();
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => { show(index - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { show(index + 1); restart(); });
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        playing = !playing;
        restart();
      });
    }

    show(0);
    restart();
  }

  /* ------------------------------------------------------------------------
     13. GLOBAL HEADER, MOBILE MENU & SCROLL HAIRLINE
     ------------------------------------------------------------------------ */
  function initGlobalChrome() {
    const header = document.getElementById('site-header');
    const hairline = document.getElementById('scroll-hairline');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
        const open = navMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
      });
      navMenu.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          navMenu.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY || window.pageYOffset;
        if (header) header.classList.toggle('scrolled', y > 24);
        if (hairline) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          hairline.style.width = `${max > 0 ? ((y / max) * 100).toFixed(1) : 0}%`;
        }
      },
      { passive: true }
    );
  }

  document.addEventListener('DOMContentLoaded', () => {
    initGlobalChrome();
    initHeroScrollChoreography();
    initFactoryReel();
    initScrollEngine();
    initStickyManufacturingJourney();
    initLookbook3D();
    initArchiveControls();
    initStyleModal();
    initQualityMatrix();
    initContactEnquiryForm();
    syncBriefIndicators();
  });
})();
