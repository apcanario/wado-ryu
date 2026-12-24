// The pictures: files of src/pictures/<group>/<key>.jpg, and how large each one is.
// The size goes into the page with the address, so the place of a picture is there before the picture and nothing below it moves.
// A new picture: put its file in the folder and its width and height here. npm test compares the two (tests/pictures.test.mjs).
const files = import.meta.glob('./pictures/*/*.jpg', { eager: true, query: '?url', import: 'default' });
const SIZES = {
  kihon: {
    ashi_barai: [710, 748], body_zones: [750, 706], foot_positions_1: [750, 440], foot_positions_2: [750, 850], geri_waza: [750, 596],
    movements: [750, 994], opening_positions: [750, 451], stances_grid: [750, 572], striking_surfaces_foot: [750, 220],
    striking_surfaces_hand: [750, 574], tsuki_waza: [850, 979], uchi_waza: [750, 585], uke_waza_1: [750, 1028], uke_waza_2: [750, 409],
  },
  kata: {
    jitte_diagram: [750, 957], bassai_photo: [1000, 1408], bassai_diagram: [750, 626], niseishi_photo: [750, 866], rohai_photo: [750, 857],
    wanshu_photo: [1000, 1408], 'pinan-godan_diagram': [750, 445], 'pinan-godan_embusen': [750, 590], 'pinan-godan_photo': [750, 1056],
    'pinan-nidan_diagram': [750, 445], 'pinan-nidan_embusen': [750, 590], 'pinan-nidan_photo': [750, 1056], 'pinan-sandan_diagram': [750, 445],
    'pinan-sandan_embusen': [750, 590], 'pinan-sandan_photo': [750, 1056], 'pinan-shodan_diagram': [750, 445], 'pinan-shodan_embusen': [750, 590],
    'pinan-shodan_photo': [750, 1056], 'pinan-yondan_diagram': [750, 445], 'pinan-yondan_embusen': [750, 590], 'pinan-yondan_photo': [750, 1056],
    kushanku_diagram: [750, 874], naihanchi_diagram: [750, 687], seishan_photo: [750, 1056], chinto_photo: [750, 1056], jihon_photo: [750, 1244],
  },
  kumite: {
    'kihon-5': [750, 2366], 'kihon-10': [750, 1148], 'kihon-6': [750, 1037], 'kihon-7': [750, 960], 'kihon-8': [750, 904], 'kihon-9': [750, 999],
    'kihon-1': [750, 1000], 'kihon-2': [750, 1085], 'kihon-3': [750, 1089], 'kihon-4': [750, 962], 'ohyo-1': [750, 547], 'ohyo-2': [750, 757],
    'ohyo-3': [750, 604], 'ohyo-4': [750, 716], 'ohyo-5': [750, 648], 'ohyo-6': [750, 827], 'ohyo-7': [750, 783], 'ohyo-8': [750, 909],
    'chudan-uchi-uke': [750, 857], 'chudan-soto-uke': [750, 836], 'maegeri-uke-1': [750, 849], 'maegeri-uke-2': [750, 850],
    'maegeri-uke-3': [750, 778], 'maegeri-uke-4': [750, 853], 'maegeri-uke-5': [750, 604], 'maegeri-uke-6': [750, 1068], 'jodan-uke-1': [750, 620],
    'jodan-uke-2': [750, 638], 'jodan-uke-3': [750, 655], 'jodan-uke-4': [750, 634],
  },
  history: {
    otsuka: [277, 362], suzuki: [267, 333], joaquim: [600, 599],
  },
  cornerstones: {
    cornerstones: [800, 514],
  },
  weapons: {
    'nage-1': [750, 282], 'nage-2': [750, 380], 'nage-3': [750, 307], 'nage-4': [750, 407], 'nage-5': [750, 294], 'nage-6': [750, 381],
    'nage-7': [680, 279], 'nage-8': [750, 307], 'nage-9': [750, 327], 'idori-1': [750, 960], 'idori-2': [750, 1195], 'idori-3': [750, 1048],
    'idori-4': [750, 1225], 'idori-5': [750, 1207], 'tachi-1': [750, 1049], 'tachi-2': [750, 1123], 'tachi-3': [750, 1138], 'tachi-4': [750, 1116],
    'tachi-5': [750, 1132], 'tanto-1': [750, 1122], 'tanto-2': [750, 1116], 'tanto-3': [750, 1138], 'tanto-4': [750, 2091], 'tanto-5': [750, 1184],
    'tanto-6': [750, 1241], 'tanto-7': [750, 1113], 'tanto-8': [750, 1069], 'tanto-9': [750, 1052], 'tanto-10': [750, 909],
  },
  wkf: {
    shomen_ni_rei_1_3: [218, 373], shomen_ni_rei_2_3: [168, 358], shomen_ni_rei_3_3: [136, 354], otagai_ni_rei_1_3: [136, 354],
    otagai_ni_rei_2_3: [168, 358], otagai_ni_rei_3_3: [135, 353], shobu_hajime: [136, 354], moto_no_ichi: [244, 344], yame_1_2: [201, 307],
    yame_2_2: [236, 307], yuko_2_2: [204, 375], yuko_1_2: [153, 354], waza_ari_1_2: [160, 379], waza_ari_2_2: [236, 358], ippon_1_2: [160, 409],
    ippon_2_2: [230, 420], senshu: [195, 373], torimasen_1_2_cancellation: [160, 391], torimasen_2_2_cancellation: [265, 389],
    tsuzukete_1_2: [366, 418], wakarete_1_2: [267, 437], wakarete_2_2: [368, 420], tsuzukete_2_2: [305, 435], passivity_1_2: [184, 379],
    passivity_2_2: [165, 361], hard_contact_or_dangerous: [165, 339], throws: [148, 354], exaggerating_injury: [166, 323], mubobi: [136, 334],
    avoiding_combat: [172, 356], pushing: [223, 384], grabbing: [154, 374], uncontrolled_attack: [164, 361], simulated_attack_elbow: [160, 361],
    simulated_attack_head: [172, 353], simulated_attack_knee: [154, 338], goading_or_talking: [178, 416], chui_1: [183, 397], chui_2: [195, 396],
    chui_3: [195, 390], hansoku_chui_1_2: [195, 399], hansoku_chui_2_2: [253, 404], fukushin_shugo_1_2: [236, 391], fukushin_shugo_2_2: [165, 410],
    aka_ao_kiken: [253, 406], hantei: [172, 388], hansoku_1_2: [183, 377], hansoku_2_2: [269, 385], shikkaku_1_3: [183, 377],
    shikkaku_2_3: [269, 385], shikkaku_3_3: [201, 385], hikiwake_1_2: [165, 388], hikiwake_2_2: [295, 453], aka_ao_no_kachi_1_2: [158, 408],
    aka_ao_no_kachi_2_2: [236, 438], video_review_1_4: [219, 391], video_review_3_4: [236, 373], video_review_2_4: [256, 379],
    video_review_4_4: [195, 355], mienai: [271, 215], sitting_position: [253, 379], yuko: [294, 383], waza_ari: [318, 385], ippon: [259, 379],
  },
};
/** The pictures of one group: { key: what an <img> needs }. Its own `key` makes each picture a new <img>: else the page shows the picture of the last kata until the next one comes. `src` is the last one: a browser that gets it before `loading` does not wait for the scroll. */
function group(name) {
  const out = {};
  for (const key of Object.keys(SIZES[name])) { const src = files[`./pictures/${name}/${key}.jpg`]; out[key] = { key: src, loading: 'lazy', width: SIZES[name][key][0], height: SIZES[name][key][1], src }; }
  return out;
}
export const KIHON_IMAGES = group('kihon'), KATA_IMAGES = group('kata'), KUMITE_IMAGES = group('kumite'), HISTORY_IMAGES = group('history');
export const CORNERSTONES_IMAGE = group('cornerstones').cornerstones, WEAPONS_IMAGES = group('weapons'), WKF_IMAGES = group('wkf');
