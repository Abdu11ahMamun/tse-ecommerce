// Free photos from Freepik (now Magnific). The free licence needs the footer credit.
// They are loaded from the stock site, so download and host them yourself before launch.
const url = (file: string) => `https://img.magnific.com/free-photo/${file}.jpg`;

const honeyDipper = url('honey-jar-with-wooden-honey-dipper_23-2149442335');
const honeyHome = url('homemade-honey-jar-front-view_23-2148346663');
const honeyDark = url('delicious-honey-dark-surface_1150-42249');
const honeyTop = url('top-view-jar-with-homemade-honey_23-2148371935');
const honeyWhite = url('delicious-honey-white-wooden-surface_1150-42231');
const honeyNuts = url('top-view-tasty-honey-with-nuts-lemon_23-2148371913');
const ghee = url('ghee-clarified-butter-jar-wooden-table-ai-generative_123827-24203');
const mustard = url('yellow-flowers-field-with-clouds_1160-457');
const sesame = url('sesame-oil-raw-black-sesame-seeds-dark-background_1150-45310');
const coconut = url('jug-coconut-oil-whit-coconut-put-dark-background_1150-28252');
const olive = url('healthy-product-olive-oil_23-2151944012');
const datesBowl = url('sweet-dates-out-wooden-bowl-marble-surface_114579-73230');
const datesDried = url('dried-dates-levitate-white-background_485709-85');
const turmeric = url('teaspoons-herbs-turmeric-powder_53876-138224');
const chili = url('top-view-red-chilli-sumac-powder-spices-with-curry-paprika-bottle-olive-oil_140725-12468');
const spices = url('assortment-aromatic-spices-herbs-cooking_84443-86560');

// By product id. The first photo is the main one.
export const productImages: Record<number, string[]> = {
  1: [honeyDipper, honeyHome, honeyTop],
  2: [honeyDark, honeyDipper],
  3: [honeyHome, mustard],
  4: [honeyWhite, honeyTop],
  5: [honeyNuts, honeyDipper],
  6: [ghee],
  7: [mustard],
  8: [sesame],
  9: [coconut],
  10: [olive],
  11: [datesBowl, datesDried],
  12: [datesDried, datesBowl],
  13: [turmeric, spices],
  14: [chili, spices],
  15: [spices, chili],
};

export const categoryImages: Record<string, string> = {
  honey: honeyDipper,
  'oil-ghee': olive,
  dates: datesBowl,
  spices,
};

export const bannerImages = [honeyWhite, spices, datesBowl, honeyNuts];
