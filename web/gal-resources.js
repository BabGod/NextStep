'use strict';
// Colorado public-law excerpts and resource snapshots reviewed October 13, 2026.
// Every excerpt is checked against the archived primary source in work/oct13-legal.
(function () {
 const CRS19='https://olls.info/crs/crs2026-title-19.pdf';
 const CRS22='https://olls.info/crs/crs2026-title-22.pdf';
 const CJD='https://www.coloradojudicial.gov/sites/default/files/2026-03/CJD%2004-06%20Effective%20January%202023.%20Attachment%20A%20amended%20March%202026%20WEB%20A11Y.pdf';
 const OCR='https://coloradochildrep.org/about/what-we-do/';
 const PD='https://www.coloradodefenders.us/for-clients/applying-for-a-public-defender/';
 const CDE='https://ed.cde.state.co.us/dropoutprevention/supportforyouthengagedinthejuvenilejusticesystem';
 const FORMS='https://www.coloradojudicial.gov/self-help-and-forms/self-help-forms/how-expunge-juvenile-delinquency-records';
 const RED='https://content.leg.colorado.gov/agencies/office-legislative-legal-services/red-book-2026';
 const ocrContact={label:'Colorado Office of the Child’s Representative',phone:'303-860-1517',email:'info@coloradochildrep.org',address:'1300 Broadway, Suite 320, Denver, CO 80203',url:OCR,linkLabel:'OCR roles & contact information'};
 const defenseContact={label:'Colorado State Public Defender — find your local office',phone:'303-764-1400',url:PD,linkLabel:'Local offices & juvenile application information'};
 const sectionUrl=(url,citation)=>{const pages={'19-1-111':81,'19-1-304':147,'19-1-306':159,'19-2.5-305':277,'19-3-203':531,'22-108-103':2046,'22-108-104':2048};const section=(citation.match(/§ ([0-9.]+-[0-9.]+-[0-9.]+)/)||[])[1];return url+'#page='+(url===CJD?(citation.includes('§ V.B.')?8:22):pages[section]);};
 const law=(citation,quote,url=CRS19,note='')=>({citation,quote,url:sectionUrl(url,citation),sourceTitle:url===CJD?'Colorado Supreme Court · Chief Justice Directive 04-06':url===CRS22?'Colorado Revised Statutes · Title 22':'Colorado Revised Statutes · Title 19',edition:url===CJD?'Role provisions effective January 9, 2023 · linked edition includes 2026 income eligibility guidelines':'2026 edition · General Assembly download',note});
 const title19={title:'Children’s Code · 2026',url:CRS19,kind:'Official statute PDF · online',desc:"The full Children’s Code contains the statutes behind this reference, including definitions, related provisions and exceptions. Search for the section number cited above and read the surrounding text. Bring questions about how it applies to your case to counsel.",pdf:true};
 const directive={title:'GAL duties · Chief Justice Directive 04-06',url:CJD,kind:'Court directive PDF · online',desc:"This court directive sets out responsibilities for attorneys appointed through OCR. Sections V.B and V.E provide the context for the GAL duties discussed in this reference, including communication and advocacy in delinquency cases. Use the complete directive to understand the quoted passage; other sections address different appointments and administrative requirements.",pdf:true};
 const reviewed='2026-10-13';
 window.GAL_RESOURCES=[
 {
  id:'gal-role',title:'GAL, defense attorney & Counsel for Youth',category:'Know the roles',
  summary:'Understand which attorney handles the youth’s defense and which attorney advocates for the youth’s best interests.',
  scope:'Colorado juvenile delinquency. The D&N comparison below applies only when there is a separate dependency and neglect case.',
  takeaways:[
   'A delinquency GAL investigates and advocates for the youth’s best interests. Defense counsel handles the criminal accusations, legal strategy and defense advice. The GAL does not replace defense counsel.',
   'At a detention hearing for a youth detained under article 2.5, the court must appoint a GAL under § 19-2.5-305(2.5). Other delinquency GAL appointments can arise under § 19-1-111(2)(a), including a conflict with a parent or a specific best-interests finding.',
   'Dependency and neglect is a different case type: generally, children under 12 have a GAL; youth 12 and older have client-directed Counsel for Youth (CFY). A separate GAL may also be appointed for diminished capacity. Those age rules do not convert a delinquency GAL into defense counsel.',
   'The youth’s GAL is not the parent’s attorney. Confirm each person’s role and current appointment for each case.'
  ],
  laws:[
   law('C.R.S. § 19-1-111(2.5)','A court shall not deem a guardian ad litem who is appointed by the court for a juvenile in a delinquency proceeding pursuant to subsection (2) of this section to be a substitute for defense counsel for the juvenile.'),
   law('CJD 04-06 § V.E, introductory paragraph','An attorney appointed as a GAL for a youth in a delinquency proceeding or a minor defendant in a direct file proceeding shall represent the youth’s best interests throughout the appointment in a manner that promotes and protects the youth’s rights.',CJD,'Court practice directive, not a statute. Read alongside §§ V.B and V.E.1–5.'),
   law('C.R.S. § 19-3-203(2), first sentence','Upon the filing of a petition pursuant to section 19-3-502 that alleges abuse or neglect of a child, the court shall appoint counsel for youth for any child or youth who is twelve years of age or older.',CRS19,'D&N cases only. Subsections (1), (3) and (7) explain the GAL/CFY age transition and diminished-capacity provisions.')
  ],
  questions:['Who is appointed as defense counsel in this case?','Is this attorney serving as a GAL or as Counsel for Youth?','Which case and court order does each appointment cover?'],
  related:['gal-lists'],contacts:[ocrContact,defenseContact],documents:[directive,title19],
  sources:[['2026 Children’s Code',CRS19],['Chief Justice Directive 04-06',CJD],['OCR explanation of attorney roles',OCR],['Public Defender offices & applications',PD],['2026 statutory amendment table',RED]],reviewed
 },
 {
  id:'gal-communication',title:'Talking with a GAL: voice & confidentiality',category:'Working together',
  summary:'Know what to expect from contact with a GAL and ask how information will be used before discussing sensitive details.',
  scope:'GAL representation in juvenile delinquency and direct-file cases. Confidentiality differs from a youth’s relationship with defense counsel or client-directed CFY.',
  takeaways:[
   'The GAL should explain their role, listen to the youth and consider the youth’s views when assessing best interests.',
   'GAL confidentiality has limits: information may need to be shared to protect the youth’s best interests. Ask the GAL to explain these limits in language the youth understands.',
   'CJD 04-06 calls for a timely meeting. Its commentary directs diligent efforts to meet a detained youth as soon as possible, no later than seven days after appointment or, for an existing appointment, detention begins. The commentary also addresses an existing meaningful relationship and professional judgment about an in-person meeting.',
   'Discuss the accusations, plea decisions and defense strategy with defense counsel. A GAL’s best-interests interview serves a different purpose.'
  ],
  laws:[
   law('CJD 04-06 § V.B.1, first paragraph (excerpt)','Because of this unique relationship, an attorney’s obligation not to reveal confidential information provided by the child or youth does not apply if the information must be revealed to ensure the child or youth’s best interests.',CJD,'The following sentence requires the GAL to explain their role and confidentiality limits and periodically check the youth’s understanding.'),
   law('CJD 04-06 § V.E.1, first paragraph (excerpt)','Ensure the youth understands the unique role of the GAL, the distinction between the GAL’s role and the role of defense counsel, and the limitations on the GAL’s duty of confidentiality set forth in section V.B.',CJD,'Read the whole paragraph and its commentary for meeting expectations and the distinction from a defense interview.')
  ],
  questions:['What can you keep private, and what might you need to tell the court or others?','How will you include the youth’s views if your recommendation differs?','What is the best way to arrange a meeting or share a concern?'],
  related:['gal-lists','dys-family'],contacts:[ocrContact],documents:[directive],
  sources:[['Chief Justice Directive 04-06',CJD],['OCR roles & contact details',OCR]],reviewed
 },
 {
  id:'detention-hearings',title:'Detention hearings & the youth’s attorneys',category:'During detention',
  summary:'A reference for what a detention hearing decides and the separate roles of defense counsel and the GAL.',
  scope:'Detention under Colorado Children’s Code article 2.5. A detention hearing is not a sentencing or adjudication hearing.',
  takeaways:[
   'The detention hearing addresses whether detention should continue and any release conditions. It does not determine whether the youth committed the alleged act.',
   'The statute requires counsel at the detention hearing for a youth detained for a delinquent act. If counsel has not been retained, it provides for the Public Defender or Alternate Defense Counsel in a conflict. Continued appointment has separate rules, including retained counsel or a court-accepted waiver under § 19-2.5-605.',
   'The statute generally sets a 48-hour hearing period excluding Saturdays, Sundays and legal holidays, with separate provisions for status-offense warrants and a reasonable extension for good cause. Ask defense counsel or the court to confirm the actual hearing date.',
   'A GAL must be appointed at the detention hearing under § 19-2.5-305(2.5). Confirm both the GAL and defense attorney before assuming one person performs both roles.'
  ],
  laws:[
   law('C.R.S. § 19-2.5-305(2), first two sentences','A juvenile who is detained for committing a delinquent act must be represented at the detention hearing by counsel. If the juvenile has not retained his or her own counsel, the court shall appoint the office of the state public defender or, in the case of a conflict, the office of alternate defense counsel to represent the juvenile.',CRS19,'This excerpt concerns the detention hearing. The rest of subsection (2) addresses continued appointment, including retained counsel and a knowing, intelligent and voluntary waiver under § 19-2.5-605(2)(c).'),
   law('C.R.S. § 19-2.5-305(3)(a)(III), first two sentences','The only purposes of a detention hearing are to determine if a juvenile should be detained further and to define conditions under which the juvenile may be released, if release is appropriate. A detention hearing must not be combined with a preliminary hearing or a first advisement.')
  ],
  questions:['Who is representing the youth at the detention hearing?','When and where is the hearing, and how can family attend?','What information about the youth’s needs or available support should the GAL receive?'],
  related:['dys-faq','dys-centers','gal-lists'],contacts:[defenseContact],documents:[title19],
  sources:[['2026 Children’s Code · § 19-2.5-305',CRS19],['Public Defender offices & juvenile applications',PD],['2026 statutory amendment table',RED]],reviewed
 },
 {
  id:'juvenile-records',title:'Case records, access & privacy',category:'Records & next steps',
  summary:'Find the right records holder and understand why access rules depend on the record and the person asking.',
  scope:'Colorado juvenile delinquency records under § 19-1-304. Court files, law-enforcement records, clinical records and the defense file can require different requests.',
  takeaways:[
   'Section 19-1-304 identifies people who can inspect juvenile court records, including the youth, certain caregivers, attorneys and the GAL. It also contains exceptions and different rules for other record types.',
   'Juvenile records are not all publicly available. Limited information about specified charges or adjudications can be public; the statute also protects particular identifying and sensitive information.',
   'For court documents, start with the court holding the case. For DYS-held records, use DYS’s records process. For discovery or the defense file, start with defense counsel.',
   'Ask what identification, authorization or court order is needed. Saving a document in this demo does not request a record or change who is legally allowed to access it.'
  ],
  laws:[
   law('C.R.S. § 19-1-304(1)(a), introductory language and (I)–(II)','Except as provided in subsection (1)(b.5) of this section, court records in juvenile delinquency proceedings or proceedings concerning a juvenile charged with the violation of any municipal ordinance except a traffic ordinance are open to inspection to the following persons without court order: (I) The juvenile named in said record; (II) The juvenile’s parent, guardian, legal custodian, or attorney;',CRS19,'Partial list. Subsections (III)–(XVII) identify additional people and agencies, including the GAL in (IV). Read (1)(b.5) and (1)(b.7) for public-access limits.'),
   law('C.R.S. § 19-1-304(1)(b)','With consent of the court, records of court proceedings in delinquency cases may be inspected by any other person having a legitimate interest in the proceedings.')
  ],
  questions:['Which agency holds the specific document I need?','Am I requesting court records, DYS records or the defense file?','What authorization or identification does that agency require?'],
  related:['court-records','dys-records'],contacts:[defenseContact],documents:[title19],
  sources:[['2026 Children’s Code · § 19-1-304',CRS19],['Public Defender office finder',PD],['2026 statutory amendment table',RED]],reviewed
 },
 {
  id:'juvenile-expungement',title:'Understanding juvenile expungement',category:'Records & next steps',
  summary:'A place to start a conversation about clearing eligible juvenile records, with official instructions and the governing law.',
  scope:'Colorado juvenile delinquency records. This page does not decide eligibility, select a filing date or cover every municipal, traffic or adult-court procedure.',
  takeaways:[
   'Eligibility and timing depend on the outcome, offense, prior history and other pending cases. Release or turning 18 does not by itself mean every record has been expunged.',
   'Section 19-1-306(8) excludes specified records. Ask counsel to review the actual court record; an onboarding topic choice is not a legal finding.',
   'The statute requires written advisements at certain stages and allows several people, including a court-appointed GAL, to initiate proceedings. Some processes are court-initiated; a petition is not always the first step.',
   'Use the official Judicial Branch instructions with the current statute and confirm the order’s scope. The linked JDF 301 instructions are dated February 24, 2025; the statutory source here is the 2026 edition.'
  ],
  laws:[
   law('C.R.S. § 19-1-306(2)(a), first sentence','At the time of the adjudication, the court shall advise the adjudicated juvenile and any respondent parent or guardian, in writing, of the right to expunge and the time period and process for expunging the order.',CRS19,'An advisement is not an eligibility finding. Read the complete section, especially the exclusions in subsection (8).'),
   law('C.R.S. § 19-1-306(1)(b)','The court, law enforcement, and all other agencies shall reply to any inquiry regarding an expunged record that no record exists with respect to the person named in the record, unless information may be shared with the inquiring party pursuant to subsection (3) of this section.',CRS19,'Expungement has statutory exceptions. The 2026 edition includes the amendment to (1)(a) by SB26-169, effective August 12, 2026.')
  ],
  questions:['Has an expungement order already been entered for this case?','Which eligibility rules and exclusions apply to the actual adjudication?','Which agencies and case numbers need to be covered by an order?'],
  related:['court-records','adjudication-packet'],contacts:[defenseContact],
  documents:[{title:'JDF 301 · Juvenile expungement instructions',url:'https://www.coloradojudicial.gov/sites/default/files/2025-02/JDF301.pdf',kind:'Court instructions PDF · February 24, 2025',desc:"JDF 301 explains the court process for asking to expunge a juvenile delinquency record, including eligibility considerations, forms and procedural steps. Use it to prepare questions and understand the paperwork before filing. The linked instructions are dated February 2025; check the court’s current materials and discuss case-specific questions with counsel.",pdf:true},{title:'Expungement instructions · official page',url:FORMS,kind:'Official webpage · online',desc:"The Judicial Branch’s publication page links the English and Spanish versions of its juvenile expungement instructions. Start here when you want the court’s available download or need the other language version. Reading the instructions is a first step toward understanding the process, not confirmation that a particular case qualifies."},title19],
  sources:[['2026 Children’s Code · § 19-1-306',CRS19],['Judicial Branch instructions',FORMS],['Public Defender office finder',PD],['2026 statutory amendment table',RED]],reviewed
 },
 {
  id:'education-return',title:'Returning to school: enrollment & credits',category:'Education & transition',
  summary:'Find the education contact, graduation planning rights and guidance for students involved in the justice system.',
  scope:'Colorado justice-engaged students as defined in § 22-108-102(3), including students involved in detention, commitment, diversion, probation or community supervision.',
  takeaways:[
   'Local education providers must designate a point of contact and publish contact information for justice-engaged students and families. Start with that person for enrollment, credit transfer and education options.',
   'The law addresses prompt enrollment for eligible students, responses to inquiries, recognition of coursework and a documented graduation plan. Eligibility and applicable federal education timelines still matter.',
   'Bring available transcripts, completed coursework and any IEP or 504 information to the school planning conversation. Ask how work completed in a facility will count toward graduation.',
   'CDE’s August 2026 guidance explains implementation for education staff, GALs, CFY and families. Its hotline webpage lists a start-up period through October 2026 and operation by November or earlier; this demo does not claim that a live hotline is already available.'
  ],
  laws:[
   law('C.R.S. § 22-108-104(1)(b), first two sentences','Designate one person to serve as point of contact for justice-engaged students and their families or caregivers. The point-of-contact person shall respond to inquiries and connect with justice-engaged students and their families or caregivers within three business days after an inquiry, pursuant to the justice-engaged student’s bill of rights established in section 22-108-103.',CRS22,'This is part of the local education provider’s duties. The following sentence provides an option for certain small and rural districts.'),
   law('C.R.S. § 22-108-103(1)(d), first two sentences','A plan for graduation developed in consultation with the justice-engaged student, the student’s family, caregiver, or advocate. The plan must consider all prior coursework completed by the student.',CRS22,'Read the rest of (d), plus (1)(b), (c), (e) and (g), for enrollment, credits, the documented plan and applicable federal protections.')
  ],
  questions:['Who is the school or district’s justice-engaged student point of contact?','How will facility coursework and partial credits be evaluated?','Who will join the graduation-planning conversation?'],
  related:['dys-education'],contacts:[{label:'CDE justice-engaged education questions · Johann Liljengren',email:'liljengren_j@cde.state.co.us',url:CDE,linkLabel:'CDE guidance & contacts'}],
  documents:[{title:'Justice-engaged youth education guidance',url:'https://ed.cde.state.co.us/fs/resource-manager/view/9c20ee40-28ff-4a93-87c0-233d49bcf419',kind:'CDE guidance PDF · August 2026',desc:"CDE’s guidance explains school reentry, credit transfer, attendance and supports for students with justice-system involvement. It includes discussion of special education, Section 504 and participation in school activities. Although written for education and youth-serving professionals, it can help families prepare questions for a school meeting and identify the relevant guidance.",pdf:true},{title:'Education law · 2026',url:CRS22,kind:'Official statute PDF · online',desc:"Title 22 contains Colorado’s education statutes. Article 108 is the part referenced here for support of justice-engaged students, including the provisions identified above. Use the cited section numbers to locate the full text and definitions, then discuss the youth’s circumstances and school plan with the education team or counsel.",pdf:true}],
  sources:[['2026 education statutes · article 108',CRS22],['CDE support for justice-engaged youth',CDE],['CDE hotline implementation status',CDE+'/justice-engaged-youth-hotline'],['2026 statutory amendment table',RED]],reviewed
 },
 {
  id:'gal-after-release',title:'Does the GAL appointment continue?',category:'Education & transition',
  summary:'Confirm who remains involved when detention ends, a sentence is imposed or the youth turns 18.',
  scope:'Juvenile delinquency GAL appointments. Release, sentencing, age and the legal basis of the appointment can affect whether it continues.',
  takeaways:[
   'A GAL appointed under the detention-hearing provision has an appointment that ends on release unless the court also finds another statutory basis. A saved contact is not proof of a current appointment.',
   'The general delinquency GAL statute also addresses termination at sentencing and at age 18, with specific exceptions. A youth should not assume the same GAL remains appointed throughout a DYS commitment.',
   'Before a transition, ask for the current appointment order and clarify who handles the next contact: defense counsel, a currently appointed GAL, a DYS client manager or another support person.',
   'Keep former GAL contact information if useful, while clearly distinguishing past contacts from people currently assigned to a case.'
  ],
  laws:[
   law('C.R.S. § 19-2.5-305(2.5)','The court shall, at the juvenile’s detention hearing, appoint a guardian ad litem for a juvenile detained pursuant to this article 2.5. An appointment made pursuant to this subsection (2.5) terminates upon the release of the juvenile from detention unless the court also finds a basis for the appointment pursuant to section 19-1-111 (2)(a).'),
   law('C.R.S. § 19-1-111(4)(b), introductory language and (I)–(II)','The appointment of the guardian ad litem terminates in a delinquency proceeding: (I) At the time sentence is imposed, unless the court continues the appointment because the child is sentenced to residential or community out-of-home placement as a condition of probation; or (II) When the child reaches eighteen years of age, unless the court continues the appointment because the court determines the appointment is necessary because of the youth’s diminished capacity.',CRS19,'Subsection (4)(c) also allows termination when the appointment is no longer necessary. Confirm the court’s actual orders and the legal basis of the appointment.')
  ],
  questions:['Is there a current court order continuing this GAL’s appointment?','Who should receive questions after release or sentencing?','Which contact information and documents should we keep for the transition?'],
  related:['gal-lists','dys-family','dys-centers'],contacts:[ocrContact],documents:[title19,directive],
  sources:[['2026 Children’s Code · §§ 19-2.5-305 and 19-1-111',CRS19],['Chief Justice Directive 04-06',CJD],['OCR roles & contact details',OCR],['2026 statutory amendment table',RED]],reviewed
 }
 ];
})();


