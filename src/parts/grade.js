

export function gradeColor(g){const m={"7th Kyu":"var(--accent-gold)","6th Kyu":"var(--accent-teal)","5th Kyu":"var(--accent-blue)","4th Kyu":"var(--belt-red-ink)","3rd Kyu":"var(--accent-brown)","2nd Kyu":"var(--accent-brown)","1st Kyu":"var(--accent-brown)","Nidan":"var(--logo-body)","Sandan":"var(--logo-body)","Yondan":"var(--logo-body)"};return m[g]||"var(--text-muted)";}
const INK={"#ff6b6b":"var(--belt-red-ink)","#457b9d":"var(--accent-blue)","#f4a261":"var(--accent-orange)","#9b5de5":"var(--accent-purple)","#2a9d8f":"var(--accent-teal)"};
export function ink(c){return INK[c]||c;}
