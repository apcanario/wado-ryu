// The addresses: a view to its hash, and back.

/* --- Hash routing (v46) --- */
function encSeg(s){try{return encodeURIComponent(s==null?"":String(s)).replace(/%20/g,"+");}catch(e){return "";}}
function decSeg(s){try{return decodeURIComponent(String(s).replace(/\+/g,"%20"));}catch(e){return s;}}
export function viewToHash(v){
  if(!v||!v.type) return "#/";
  switch(v.type){
    case "home": return "#/";
    case "category": return "#/category/"+encSeg(v.name);
    case "search": return "#/search/"+encSeg(v.query||"");
    case "syllabus": return "#/syllabus";
    case "exams": return "#/exams";
    case "exam": return "#/exam/"+encSeg(v.grade);
    case "kata": return "#/kata";
    case "kataDetail": return "#/kata/"+encSeg(v.id);
    case "kihon": return "#/kihon";
    case "kihonSection": return "#/kihon/"+encSeg(v.id);
    case "kumiteForms": return "#/kumite-forms";
    case "kumiteFormDetail": return "#/kumite-forms/"+encSeg(v.groupKey)+"/"+encSeg(v.id);
    case "weapons": return "#/weapons";
    case "weaponDetail": return "#/weapons/"+encSeg(v.weaponGroup)+"/"+encSeg(v.id);
    case "history": return "#/history";
    case "historyDetail": return "#/history/"+encSeg(v.id);
    case "principles": return "#/principles";
    case "principleDetail": return "#/principles/"+encSeg(v.id);
    case "glossary": return "#/glossary";
    case "credits": return "#/credits";
    case "strengthMobility": return "#/strength-mobility";
    case "sportKumite": return "#/sport-kumite";
    case "sportKumiteSessions": return "#/sport-kumite/sessions";
    case "kumiteDrills": return "#/sport-kumite/drills";
    case "strengthLibrary": return "#/strength-mobility/strength";
    case "mobilityLibrary": return "#/strength-mobility/mobility";
    case "warmupLibrary": return "#/strength-mobility/warmup";
    case "wkfRules": return "#/wkf-rules";
    case "wkfRuleDetail": return "#/wkf-rules/"+encSeg(v.id);
    case "wkfGestures": return "#/wkf-gestures";
    default: return "#/";
  }
}
export function hashToView(hash){
  var h=(hash||"").replace(/^#/,"").replace(/^\//,"");
  if(!h) return {type:"home"};
  var parts=h.split("/").map(decSeg);
  var p0=parts[0], p1=parts[1], p2=parts[2];
  switch(p0){
    case "category": return p1!==undefined?{type:"category",name:p1}:{type:"home"};
    case "search": return {type:"search",query:p1!==undefined?p1:""};
    case "syllabus": return {type:"syllabus"};
    case "exams": return {type:"exams"};
    case "exam": return p1!==undefined?{type:"exam",grade:p1}:{type:"exams"};
    case "kata": return p1!==undefined?{type:"kataDetail",id:p1}:{type:"kata"};
    case "kihon": return p1!==undefined?{type:"kihonSection",id:p1}:{type:"kihon"};
    case "kumite-forms": return (p1!==undefined&&p2!==undefined)?{type:"kumiteFormDetail",groupKey:p1,id:p2}:{type:"kumiteForms"};
    case "weapons": return (p1!==undefined&&p2!==undefined)?{type:"weaponDetail",weaponGroup:p1,id:p2}:{type:"weapons"};
    case "history": return p1!==undefined?{type:"historyDetail",id:p1}:{type:"history"};
    case "principles": return p1!==undefined?{type:"principleDetail",id:p1}:{type:"principles"};
    case "glossary": return {type:"glossary"};
    case "credits": return {type:"credits"};
    case "library": return {type:"strengthMobility"};
    case "sport-kumite": return p1==="sessions"?{type:"sportKumiteSessions"}:(p1==="drills"?{type:"kumiteDrills"}:{type:"sportKumite"});
    case "strength-mobility": return p1==="strength"?{type:"strengthLibrary"}:(p1==="mobility"?{type:"mobilityLibrary"}:(p1==="warmup"?{type:"warmupLibrary"}:{type:"strengthMobility"}));
    case "wkf-rules": return p1!==undefined?{type:"wkfRuleDetail",id:p1}:{type:"wkfRules"};
    case "wkf-gestures": return {type:"wkfGestures"};
    default: return {type:"home"};
  }
}
