import {baseCards,baseDecks,baseCardMap,baseDeckMap} from './flash-content.mjs';
export const DAY=86400000, MIN=60000;
export const defaultIntervals=[5,1440,4320,10080];
export const ratingNames=['Noch einmal','Unsicher','Fast sicher','Sicher'];
export const freshFlash=()=>({decks:{},cards:{},reviews:{},awards:{},days:{},intervals:[...defaultIntervals]});
export const flashOf=s=>s.flash||freshFlash();
const own=(o,k)=>Object.hasOwn(o,k);
export function decksOf(s){const f=flashOf(s);return [...baseDecks.map(d=>own(f.decks,d.id)?f.decks[d.id]:d),...Object.entries(f.decks).filter(([id])=>!own(baseDeckMap,id)).map(([,d])=>d)].filter(Boolean);}
export function cardsOf(s){const f=flashOf(s),ids=new Set(decksOf(s).map(d=>d.id));return [...baseCards.map(c=>own(f.cards,c.id)?f.cards[c.id]:c),...Object.entries(f.cards).filter(([id])=>!own(baseCardMap,id)).map(([,c])=>c)].filter(c=>c&&ids.has(c.deckId));}
export function nextInterval(intervals,rating,old){let base=intervals[rating];if(rating>=2&&old?.rating>=2)base=Math.max(base,Math.round(old.minutes*(rating===3?2:1.5)));return Math.min(525600,base);}
export function flashStats(s,deckId,now=Date.now()){let cards=cardsOf(s).filter(c=>!deckId||c.deckId===deckId),f=flashOf(s),n=0,due=0,secure=0,reviews=0;for(let c of cards){const r=f.reviews[c.id];if(!r)n++;else{reviews+=r.count;if(r.due<=now)due++;if(r.rating>=2&&r.due>now)secure++;}}return {total:cards.length,new:n,due,secure,reviewed:cards.length-n,reviews};}
export const flashXP=s=>Object.keys(flashOf(s).awards).filter(k=>own(baseCardMap,k)).length*3;
export function streak(s,now=Date.now()){let d=Math.floor(now/DAY),days=flashOf(s).days;if(!days[d])d--;let n=0;while(days[d]&&n<366){n++;d--;}return n;}
export function flashBadges(s){const f=flashOf(s),st=flashStats(s);return [{icon:'🃏',name:'Kartenstart',yes:st.reviewed>=1},{icon:'🧠',name:'25 Karten gelernt',yes:st.reviewed>=25},{icon:'🌟',name:'50 sichere Karten',yes:st.secure>=50},{icon:'🔥',name:'3 Lerntage in Folge',yes:streak(s)>=3},{icon:'🏅',name:'Kartenmeister',yes:Object.keys(f.awards).length>=baseCards.length}];}
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function text(v,max,label){assert(typeof v==='string'&&v.trim().length>0&&v.length<=max,`${label}: 1–${max} Zeichen erforderlich.`);return v.trim();}
const idOK=(id,prefix)=>typeof id==='string'&&new RegExp(`^${prefix}-[a-z0-9-]{8,70}$`).test(id);
const findDeck=(s,id)=>decksOf(s).find(d=>d.id===id);
const findCard=(s,id)=>cardsOf(s).find(c=>c.id===id);
function addDeck(s,f,id,name){assert(idOK(id,'d')&&!own(f.decks,id)&&!own(baseDeckMap,id),'Ungültige oder bereits vorhandene Stapel-ID.');assert(decksOf(s).length<50,'Maximal 50 Stapel pro Konto.');f.decks[id]={id,name:text(name,100,'Stapelname'),icon:'🗂️',color:'teal'};}
function addCard(s,f,id,deckId,front,back){assert(idOK(id,'c')&&!own(f.cards,id)&&!own(baseCardMap,id),'Ungültige oder bereits vorhandene Karten-ID.');assert(findDeck(s,deckId),'Stapel nicht gefunden.');assert(Object.keys(f.cards).filter(k=>!own(baseCardMap,k)).length<400,'Maximal 400 eigene Karten.');f.cards[id]={id,deckId,front:text(front,1500,'Vorderseite'),back:text(back,4000,'Rückseite'),topic:'Eigene Karte',icon:'🗂️',kind:'Eigene Karte'};}
export function mutateFlash(s,e,now=Date.now()){
 const f=s.flash??=freshFlash();
 switch(e.type){
 case 'flashRate':{const c=findCard(s,e.id);assert(c,'Karte nicht gefunden.');assert(Number.isInteger(e.rating)&&e.rating>=0&&e.rating<=3,'Ungültige Bewertung.');const old=f.reviews[c.id];assert(e.previous===(old?.count||0),'Die Karte wurde bereits geändert. Bitte laden Sie den Lernstand neu.');assert(!old||old.due<=now,'Diese Karte ist noch nicht fällig. Nutzen Sie das freie Training.');const minutes=nextInterval(f.intervals,e.rating,old);f.reviews[c.id]={count:(old?.count||0)+1,rating:e.rating,minutes,due:now+minutes*MIN,last:now};const d=Math.floor(now/DAY);f.days[d]=(f.days[d]||0)+1;for(const k of Object.keys(f.days))if(Number(k)<d-366)delete f.days[k];const b=own(baseCardMap,c.id)?baseCardMap[c.id]:null;if(e.rating>=2&&b&&b.front===c.front&&b.back===c.back)f.awards[c.id]=true;break;}
 case 'flashIntervals':assert(Array.isArray(e.intervals)&&e.intervals.length===4&&e.intervals.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=525600&&(i===0||n>=e.intervals[i-1])),'Intervalle müssen aufsteigend sein (1 Minute bis 365 Tage).');f.intervals=[...e.intervals];break;
 case 'flashDeckAdd':addDeck(s,f,e.id,e.name);break;
 case 'flashDeckRename':{const d=findDeck(s,e.id);assert(d,'Stapel nicht gefunden.');f.decks[d.id]={...d,name:text(e.name,100,'Stapelname')};break;}
 case 'flashDeckDelete':{const d=findDeck(s,e.id);assert(d,'Stapel nicht gefunden.');for(const c of cardsOf(s).filter(c=>c.deckId===d.id)){if(own(baseCardMap,c.id))f.cards[c.id]=null;else delete f.cards[c.id];delete f.reviews[c.id];}if(own(baseDeckMap,d.id))f.decks[d.id]=null;else delete f.decks[d.id];break;}
 case 'flashCardAdd':addCard(s,f,e.id,e.deckId,e.front,e.back);break;
 case 'flashCardEdit':{const c=findCard(s,e.id);assert(c,'Karte nicht gefunden.');assert(findDeck(s,e.deckId),'Stapel nicht gefunden.');const front=text(e.front,1500,'Vorderseite'),back=text(e.back,4000,'Rückseite');f.cards[c.id]={...c,front,back,deckId:e.deckId};if(front!==c.front||back!==c.back)delete f.reviews[c.id];break;}
 case 'flashCardDelete':{const c=findCard(s,e.id);assert(c,'Karte nicht gefunden.');if(own(baseCardMap,c.id))f.cards[c.id]=null;else delete f.cards[c.id];delete f.reviews[c.id];break;}
 case 'flashRestore':{for(const d of baseDecks)if(f.decks[d.id]===null)delete f.decks[d.id];for(const c of baseCards)if(f.cards[c.id]===null)delete f.cards[c.id];break;}
 case 'flashImport':{assert(Array.isArray(e.cards)&&e.cards.length>0&&e.cards.length<=200,'Import: 1–200 Karten pro Stapel.');addDeck(s,f,e.id,e.name);for(let i=0;i<e.cards.length;i++){const c=e.cards[i];assert(c&&typeof c==='object','Ungültige Karte.');addCard(s,f,`c-${e.id.slice(2)}-${i}`,e.id,c.front,c.back);}break;}
 default:throw Error('Unbekannte Kartenaktion.');
 }
 assert(new TextEncoder().encode(JSON.stringify(f)).length<=1000000,'Kartenspeicher voll (1 MB). Exportieren und löschen Sie nicht benötigte Karten.');
 return s;
}
