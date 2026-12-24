// The content: one file for each part. en/ and pt/ hold one language, both/ what has the two languages side by side in each entry, or none.
// Both languages are loaded at the start: an entry with no Portuguese shows the English one, and the switch works with no network.
import EX from './en/exercises.json';
import EX_PT from './pt/exercises.json';
import SYL from './en/syllabus.txt?raw';
import SYL_PT from './pt/syllabus.txt?raw';
import EXAMS from './en/exams.json';
import EXAMS_PT from './pt/exams.json';
import KATA_INTRO from './en/kata-intro.txt?raw';
import KATA_INTRO_PT from './pt/kata-intro.txt?raw';
import KIHON_SECTIONS from './en/kihon.json';
import KIHON_SECTIONS_PT from './pt/kihon.json';
import KUMITE_FORMS from './en/kumite-forms.json';
import KUMITE_FORMS_PT from './pt/kumite-forms.json';
import WEAPONS_DATA from './en/weapons.json';
import WEAPONS_DATA_PT from './pt/weapons.json';
import HISTORY_PAGES from './en/history-pages.json';
import HISTORY_PAGES_PT from './pt/history-pages.json';
import HISTORY_C from './en/history.json';
import HISTORY_C_PT from './pt/history.json';
import PRINCIPLES_PAGES from './en/principles-pages.json';
import PRINCIPLES_PAGES_PT from './pt/principles-pages.json';
import PRINCIPLES_C from './en/principles.json';
import PRINCIPLES_C_PT from './pt/principles.json';
import CREDITS_C from './en/credits.json';
import CREDITS_C_PT from './pt/credits.json';
import CREDITS_INTRO from './en/credits-intro.txt?raw';
import CREDITS_INTRO_PT from './pt/credits-intro.txt?raw';
import CREDITS_LINEAGE from './en/credits-lineage.txt?raw';
import CREDITS_LINEAGE_PT from './pt/credits-lineage.txt?raw';
import ACK_INTRO from './en/thanks-intro.txt?raw';
import ACK_INTRO_PT from './pt/thanks-intro.txt?raw';
import SK_DRILLS from './en/session-drills.json';
import SK_DRILLS_PT from './pt/session-drills.json';
import SK_RI from './en/intensity.json';
import SK_RI_PT from './pt/intensity.json';
import GLOSSARY from './en/glossary.json';
import GLOSSARY_PT from './pt/glossary.json';
import WKF_RULES from './en/wkf-rules.json';
import WKF_RULES_PT from './pt/wkf-rules.json';
import WKF_TERMINOLOGY from './en/wkf-terminology.json';
import WKF_TERMINOLOGY_PT from './pt/wkf-terminology.json';
import WKF_CATEGORIES from './en/wkf-categories.json';
import WKF_CATEGORIES_PT from './pt/wkf-categories.json';
import LABELS_PT from './pt/labels.json';
import KUMITE_DRILLS from './both/kumite-drills.json';
import STRENGTH_MOBILITY from './both/strength-mobility.json';
import WARMUP_DATA from './both/warmup.json';
import KUMITE_SESSIONS from './both/kumite-sessions.json';
import KATA from './both/kata.json';
import UI from './both/words.json';
import WKF_GESTURES from './both/wkf-gestures.json';
import KATA_VIDEOS from './both/kata-videos.json';
import KUMITE_VIDEOS from './both/kumite-videos.json';
export {
  EX, EX_PT, SYL, SYL_PT, EXAMS, EXAMS_PT, KATA_INTRO, KATA_INTRO_PT, KIHON_SECTIONS, KIHON_SECTIONS_PT, KUMITE_FORMS, KUMITE_FORMS_PT, WEAPONS_DATA,
  WEAPONS_DATA_PT, HISTORY_PAGES, HISTORY_PAGES_PT, HISTORY_C, HISTORY_C_PT, PRINCIPLES_PAGES, PRINCIPLES_PAGES_PT, PRINCIPLES_C, PRINCIPLES_C_PT,
  CREDITS_C, CREDITS_C_PT, CREDITS_INTRO, CREDITS_INTRO_PT, CREDITS_LINEAGE, CREDITS_LINEAGE_PT, ACK_INTRO, ACK_INTRO_PT, SK_DRILLS, SK_DRILLS_PT,
  SK_RI, SK_RI_PT, GLOSSARY, GLOSSARY_PT, WKF_RULES, WKF_RULES_PT, WKF_TERMINOLOGY, WKF_TERMINOLOGY_PT, WKF_CATEGORIES, WKF_CATEGORIES_PT, LABELS_PT,
  KUMITE_DRILLS, STRENGTH_MOBILITY, WARMUP_DATA, KUMITE_SESSIONS, KATA, UI, WKF_GESTURES, KATA_VIDEOS, KUMITE_VIDEOS,
};
