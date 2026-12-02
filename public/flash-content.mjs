// Generated from the course's exact lesson blocks and selected practice cases.
// IDs are stable for existing learning progress; do not reorder the source blocks.
import {chapters,units} from './content.mjs';
export const baseDecks=chapters.map(c=>({id:`deck-${c.id}`,name:c.title,icon:c.icon,color:c.color}));
const questions={
 '1.2':['Welche drei Arten des geschriebenen Rechts gibt es und wer erlässt sie?','Wie unterscheiden sich Gewohnheitsrecht, Rechtsprechung und gesellschaftliche Normen?','Wie ist die Rangordnung des Rechts im vereinfachten Lernmodell aufgebaut?'],
 '1.3':['Was kennzeichnet öffentliches Recht?','Was kennzeichnet Privatrecht?','Woran erkennen Sie, ob eine Gemeinde öffentlich- oder privatrechtlich handelt?'],
 '2.1':['Was bedeutet Rechtsfähigkeit und wann beginnt und endet sie bei Menschen?','Wer ist eine natürliche Person?','Was ist eine juristische Person? Nennen Sie Arten, Beispiele und Beginn der Rechtsfähigkeit.'],
 '2.2':['Was ist Geschäftsfähigkeit? Welche Altersstufen gelten?','Welche Rechtsfolge hat Geschäftsunfähigkeit? Was gilt für einen Boten?','Was bedeutet Deliktfähigkeit? Welche Altersgrenzen und Ausnahmen gelten?','Welche Altersgruppen unterscheidet die Strafmündigkeit?'],
 '2.3':['Wann ist bei Minderjährigen Zustimmung nötig und welche Rechtsfolgen hat sie?','Wann greift § 107 BGB?','Welche Voraussetzungen hat der Taschengeldparagraph (§ 110 BGB)?','Was ermöglicht § 113 BGB?'],
 '3.1':['Was sind Rechtsobjekte? Wie werden Sachen und Tiere eingeordnet?','Unterscheiden Sie bewegliche, unbewegliche, vertretbare und nicht vertretbare Sachen.','Unterscheiden Sie absolute und relative Rechte.'],
 '3.2':['Was bedeutet Eigentum?','Was bedeutet Besitz? Unterscheiden Sie unmittelbaren und mittelbaren Besitz.','Ein Beamer wird vom Eigentümer an PixelWerk vermietet. Wer ist Eigentümer, wer besitzt unmittelbar und mittelbar?'],
 '3.3':['Warum ist der Kaufvertrag nicht dasselbe wie die Eigentumsübertragung?','Welche vier Arten der Eigentumsübertragung beweglicher Sachen gibt es?','Wie wird Eigentum an einem Grundstück übertragen?','Was bedeutet ein vereinbarter Eigentumsvorbehalt?'],
 '3.4':['Wann ist gutgläubiger Erwerb beweglicher Sachen vom Nichtberechtigten möglich?','Was bedeutet Abhandenkommen? Welche Ausnahmen gibt es?','Welche besonderen Erwerbsfälle gibt es neben der Übereignung?'],
 '4.1':['Definieren Sie die Willenserklärung.','Wie kann eine Willenserklärung ausdrücklich abgegeben werden?','Was ist konkludentes Handeln?','Welche rechtliche Bedeutung hat Schweigen?'],
 '4.2':['Was ist ein einseitiges Rechtsgeschäft? Welche zwei Arten gibt es?','Was ist ein zwei-/mehrseitiges Rechtsgeschäft?','Warum ist eine Schenkung kein einseitiges Rechtsgeschäft?'],
 '4.3':['Was besagt der Grundsatz der Formfreiheit?','Welche zwei Funktionen haben Formvorschriften?','Was verlangt die Schriftform? Nennen Sie Beispiele und Sonderfälle.','Was bedeutet öffentliche Beglaubigung? Nennen Sie Beispiele.','Was bedeutet notarielle Beurkundung? Nennen Sie Beispiele und die Folge eines Formmangels.'],
 '5.1':['Welche Wirkung hat die Nichtigkeit?','Welche Erklärungen sind nach § 105 BGB nichtig?','Unterscheiden Sie Schein- und Scherzgeschäft.','Welche Nichtigkeitsgründe betreffen §§ 125, 134 und 138 BGB?'],
 '5.2':['Was bedeutet Anfechtbarkeit? Welche Erklärung und Fristen gelten?','Unterscheiden Sie Erklärungs- und Inhaltsirrtum (§ 119 Abs. 1 BGB).','Unterscheiden Sie Eigenschaftsirrtum und falsche Übermittlung.','Welche Anfechtungsgründe nennt § 123 BGB?','Warum reicht ein Motivirrtum grundsätzlich nicht zur Anfechtung?'],
 '6.1':['Wie kommt ein Kaufvertrag zustande?','Was unterscheidet eine Anpreisung von einem verbindlichen Antrag?','Wie lange bindet ein Angebot?','Welche Folge hat eine abweichende oder verspätete Annahme?'],
 '6.2':['Welche Inhalte können in einem Kaufvertrag geregelt werden?','Welche Lieferklauseln und Kostenregeln kennt das kaufmännische Schulmodell?','Welche Pflichten haben Käufer und Verkäufer nach § 433 BGB?','Was ist die Erfüllung eines Kaufvertrags?'],
 '6.3':['Wo liegt der gesetzliche Erfüllungsort für Ware und Geld?','Was ist der Gerichtsstand?','Wann geht die Gefahr bei Übergabe, Versendung unter Unternehmen und Verbrauchsgüterkauf über?'],
 '6.4':['Was ist ein Sachmangel? Nennen Sie Mängelarten.','Was ist ein Rechtsmangel?','Worauf kommt es bei der Prüfung eines Mangels an?'],
 '6.5':['Was ist Nacherfüllung? Wer wählt und wer trägt die Kosten?','Welche Rechte kommen nach fehlgeschlagener Nacherfüllung in Betracht?','Wie gehen Sie bei einer mangelhaften Lieferung vor?']
};
// Additional short recall cards for particularly dense lesson blocks.
const extras=[
['1.2','gesetz','Wer beschließt ein Gesetz?','**Legislative** → Bundestag unter Mitwirkung des Bundesrates bzw. Landtag.'],
['1.2','verordnung','Wer erlässt eine Rechtsverordnung?','**Exekutive** auf gesetzlicher Ermächtigung.'],
['1.2','satzung','Was ist eine Satzung?','Regelt eigene Angelegenheiten von **Selbstverwaltungsträgern**, z. B. einer Gemeinde.'],
['1.2','rang','Welcher Grundsatz gilt bei widersprüchlichen Rechtsnormen?','**Höherrangiges Recht** geht im Konflikt vor.\nBundesrecht bricht Landesrecht (Art. 31 GG).'],
['2.3','zustimmung','Was unterscheidet Einwilligung und Genehmigung?','**Einwilligung** → Zustimmung vorher.\n**Genehmigung** → Zustimmung nachher; macht den Vertrag grundsätzlich rückwirkend wirksam.\nVerweigerung → endgültig unwirksam.'],
['2.3','abo','Warum ist ein Abo mit offenen Monatsraten nicht nach § 110 BGB wirksam?','Die geschuldete Leistung ist **nicht vollständig bewirkt**. Ohne Zustimmung bleibt der Vertrag zunächst schwebend unwirksam (§ 108 BGB).'],
['3.3','929a','§ 929 Satz 1 BGB: Welche Voraussetzungen?','**Einigung über Eigentumswechsel + Übergabe** bei Berechtigung.\nBeispiel: Gerät wird unmittelbar an den Käufer übergeben.'],
['3.3','929b','§ 929 Satz 2 BGB: Wann genügt die Einigung?','Der Erwerber ist **bereits Besitzer**.\nBeispiel: Ein zuvor gemietetes Gerät wird gekauft.'],
['3.3','930','§ 930 BGB: Was ist ein Besitzkonstitut?','**Einigung + Besitzmittlungsverhältnis**. Der Veräußerer behält die Sache, etwa aufgrund einer Rückleihe.'],
['3.3','931','§ 931 BGB: Was ist bei Besitz eines Dritten nötig?','**Einigung + Abtretung des Herausgabeanspruchs**.\nBeispiel: Eine Anlage steht noch bei einem Mieter.'],
['3.4','935','Warum unterscheidet sich die gestohlene von der freiwillig verliehenen Sache?','**Gestohlen** → unfreiwillig abhandengekommen; gutgläubiger Erwerb grundsätzlich ausgeschlossen (§ 935).\n**Verliehen** → freiwillig überlassen; gutgläubiger Erwerb unter Voraussetzungen möglich (§ 932).'],
['3.4','ersitzung','Wann ist Ersitzung beweglicher Sachen möglich?','§ 937 BGB: **zehnjähriger Eigenbesitz** und guter Glaube.'],
['4.3','testament','Welche Form braucht ein eigenhändiges Testament?','**Gesamter Text handschriftlich und unterschrieben** (§ 2247 BGB). Ein Computerausdruck mit Unterschrift genügt nicht.'],
['4.3','miete','Welche Folge hat ein nur mündlicher Wohnraummietvertrag über drei Jahre?','Der Vertrag gilt grundsätzlich als **auf unbestimmte Zeit geschlossen** (§ 550 BGB), nicht als nichtig.'],
['5.1','schein','Wann liegt ein Scheingeschäft vor?','§ 117 BGB: Die Erklärung wird **einverständlich nur zum Schein** abgegeben. Sie ist nichtig.'],
['5.1','scherz','Wann liegt ein Scherzgeschäft vor?','§ 118 BGB: Eine nicht ernst gemeinte Erklärung in der Erwartung, dass der Mangel an Ernstlichkeit erkannt wird. Sie ist nichtig.'],
['5.1','wucher','Wann kann Wucher zur Nichtigkeit führen?','§ 138 BGB: z. B. **auffälliges Missverhältnis** der Leistungen unter Ausnutzung einer Zwangslage.'],
['5.2','fristen','Welche Anfechtungsfristen unterscheidet der Kurs?','Irrtum oder falsche Übermittlung → **unverzüglich** (§ 121 BGB).\nTäuschung oder Drohung → grundsätzlich **ein Jahr** ab Entdeckung bzw. Ende der Zwangslage (§ 124 BGB).'],
['5.2','wirkung','Nichtig oder anfechtbar: Worin liegt der Unterschied?','**Nichtig** → von Anfang an unwirksam.\n**Anfechtbar** → zunächst wirksam; erst wirksame Anfechtung führt rückwirkend zur Nichtigkeit (§ 142 BGB).'],
['5.2','irrtum','Erklärungsirrtum, Inhaltsirrtum oder Übermittlungsfehler: Wie unterscheiden Sie?','**Erklärungsirrtum** → verschrieben, versprochen, verklickt (§ 119 I).\n**Inhaltsirrtum** → Bedeutung der eigenen Erklärung verkannt (§ 119 I).\n**Falsche Übermittlung** → Bote oder Übermittlungseinrichtung gibt Erklärung falsch weiter (§ 120).'],
['6.1','frist','Gilt für jedes schriftliche Angebot eine gesetzliche Sieben-Tage-Frist?','**Nein.** § 147 II BGB: Annahme innerhalb der Zeit, in der die Antwort regelmäßig erwartet werden kann. Eine Woche bei Briefen ist nur eine Schulfaustregel. Gesetzte Frist: § 148 BGB.'],
['6.1','angebot','Händler bietet 20 Kabel zu je 8 €, Käufer antwortet: 20 zu je 7 €. Was gilt?','Die Antwort ist **Ablehnung und neuer Antrag** zu 7 € je Stück (§ 150 Abs. 2 BGB). Ein Kaufvertrag entsteht erst durch Annahme dieses neuen Antrags.'],
['6.2','pflichten','Was schuldet der Käufer nach § 433 BGB?','**Kaufpreis zahlen + Sache abnehmen.**'],
['6.2','fracht','Wer trägt die Transportkosten bei „ab Lager“, „ab Bahnhof“, „frachtfrei“ und „frei Haus“?','**Ab Lager** → Käufer alle Transportkosten.\n**Ab Bahnhof** → Käufer ab Versandstation.\n**Frachtfrei** → Käufer ab Empfangsstation.\n**Frei Haus** → Verkäufer bis zum Empfänger.\nVereinfachtes kaufmännisches Modell.'],
['6.3','gefahr','Wann geht die Gefahr beim üblichen Verbrauchsgüterkauf mit Versand über?','Grundsätzlich **erst bei Übergabe an den Verbraucher** (§ 475 Abs. 2 i. V. m. § 446 BGB), nicht schon bei Übergabe an die Spedition.'],
['6.5','wahl','Wer wählt Reparatur oder Ersatzlieferung?','Der **Käufer** wählt grundsätzlich (§ 439 BGB). Der Verkäufer darf die gewählte Art unter gesetzlichen Voraussetzungen verweigern, z. B. bei Unverhältnismäßigkeit.'],
['6.5','rechte','Was ist der Unterschied zwischen Minderung und Rücktritt?','**Minderung** → Kaufpreis wird herabgesetzt.\n**Rücktritt** → Vertrag wird rückabgewickelt; bei unerheblichem Mangel grundsätzlich ausgeschlossen.\nJeweils gesetzliche Voraussetzungen beachten.']
];
// Layout variants use the same definitions in short, scan-friendly rows.
const miniLayouts={
 '1.2-3':'Vereinfachtes Lernmodell (von oben nach unten):\n\n**Völker-/Europarecht** → 1. Stufe\n**Verfassungen** → 2. Stufe\n**Gesetze** → 3. Stufe\n**Rechtsverordnungen** → 4. Stufe\n**Satzungen** → 5. Stufe\n\n**Höherrangiges Recht** geht im Konflikt vor; Bundesrecht bricht Landesrecht (Art. 31 GG). Das Verhältnis von Völkerrecht, EU-Recht und Verfassungsrecht ist in der Realität differenzierter.',
 '2.2-1':'**Fähigkeit, selbst wirksam Rechtsgeschäfte vorzunehmen.**\n\n**0–6 Jahre** → geschäftsunfähig (§ 104 BGB)\n**7–17 Jahre** → beschränkt geschäftsfähig (§ 106 BGB)\n**Ab 18 Jahren** → grundsätzlich voll geschäftsfähig\n\nAuch eine dauerhafte krankhafte Störung, die freie Willensbestimmung ausschließt, kann Geschäftsunfähigkeit begründen.',
 '2.2-4':'**Unter 14** → nicht strafmündig (§ 19 StGB)\n**14–17** → Jugendstrafrecht bei nötiger Reife\n**18–20** → Heranwachsende, ggf. Jugendstrafrecht\n**Ab 21** → Erwachsenenstrafrecht',
 '3.3-2':'**§ 929 Satz 1** → Einigung über Eigentumswechsel + Übergabe.\n**§ 929 Satz 2** → Einigung genügt, wenn der Erwerber bereits Besitzer ist.\n**§ 930** → Einigung + Besitzkonstitut (Veräußerer behält Sache aufgrund eines Besitzmittlungsverhältnisses).\n**§ 931** → Einigung + Abtretung des Herausgabeanspruchs, wenn ein Dritter besitzt.',
 '4.2-1':'Eine Willenserklärung genügt.\n\n**Empfangsbedürftig** → muss zugehen, etwa Kündigung, Anfechtung, Rücktritt.\n**Nicht empfangsbedürftig** → kein Zugang bei einem bestimmten Empfänger nötig, etwa Testament (wirksam errichtet) oder öffentlich bekanntgemachte Auslobung.',
 '6.3-1':'Ort, an dem der Schuldner die Leistung erbringen muss. Ohne besondere Vereinbarung:\n\n**Ware / Holschuld** → grundsätzlich beim Verkäufer (§ 269 BGB).\n**Geld / qualifizierte Schickschuld** → grundsätzlich am Sitz des Käufers, der es auf eigene Kosten und Gefahr übermittelt (§ 270 BGB).',
 '6.3-3':'Gefahr des zufälligen Untergangs / der Verschlechterung:\n\n**Grundsatz** → bei Übergabe (§ 446).\n**Versendungskauf unter Unternehmen auf Käuferwunsch** → bei ordnungsgemäßer Übergabe an Transportperson (§ 447).\n**Üblicher Verbrauchsgüterkauf** → Versandrisiko beim Händler bis zur Übergabe an den Verbraucher (§ 475 Abs. 2).',
 '6.5-3':'**1.** Mangel beschreiben und dokumentieren.\n**2.** Nacherfüllung verlangen.\n**3.** Angemessene Gelegenheit geben.\n**4.** Bei Vorliegen der Voraussetzungen weitere Rechte prüfen.\n\nKeine pauschale Pflicht, jeden Mangel zweimal reparieren zu lassen.'
};
const make=(u,id,front,back,kind='Wissen')=>({id,deckId:`deck-${u.id.split('.')[0]}`,front,back,topic:u.title,icon:u.icon,kind});
function caseCard(u,q){let front=q.prompt,back=q.solution;
 if(q.type==='match'){front+='\n\n'+q.items.map(x=>'• '+x).join('\n')+'\n\nKategorien: '+q.categories.join(' · ');back=q.items.map((x,i)=>`**${x}** → ${q.categories[q.answer[i]]}`).join('\n')+'\n\n'+q.solution;}
 else if(q.type==='order'){front+='\n\n'+q.items.map(x=>'• '+x).join('\n');back=q.answer.map((i,n)=>`${n+1}. ${q.items[i]}`).join('\n')+'\n\n'+q.solution;}
 else if(q.type==='single'||q.type==='multi'){front+='\n\n'+q.options.map(x=>'• '+x).join('\n');back='**Lösung:** '+(q.type==='single'?[q.answer]:q.answer).map(i=>q.options[i]).join(' · ')+'\n\n'+q.solution;}
 else if(q.type==='tf'){front='Richtig oder falsch?\n'+front;back=`**${q.answer?'Richtig':'Falsch'}**\n\n${q.solution}`;}
 return make(u,`fc-q-${q.id}`,front,back,'Falltraining');
}
export const baseCards=units.filter(u=>u.id!=='test').flatMap(u=>{
 const defs=u.learn.map(([title,back],i)=>make(u,`fc-l-${u.id}-${i+1}`,questions[u.id]?.[i]||`Erklären Sie: ${title}.`,miniLayouts[`${u.id}-${i+1}`]||back));
 const atoms=extras.filter(x=>x[0]===u.id).map(([,id,front,back])=>make(u,`fc-x-${u.id}-${id}`,front,back));
 const cases=[u.questions.find(q=>q.afb===2&&!q.bonus&&['match','order'].includes(q.type))||u.questions.find(q=>q.afb===2&&!q.bonus),u.questions.find(q=>q.afb===3&&!q.bonus)].filter(Boolean).map(q=>caseCard(u,q));
 return [...defs,...atoms,...cases];
});
export const baseCardMap=Object.fromEntries(baseCards.map(c=>[c.id,c]));
export const baseDeckMap=Object.fromEntries(baseDecks.map(d=>[d.id,d]));
