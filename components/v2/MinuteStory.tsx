/**
 * Minute One, told as a short story in three rows: small-caps label, serif
 * heading, copy and a pulled line on one side; a phone screen standing in
 * front of a photo on the other, alternating sides. The phone screens are
 * illustrative, with sample names and numbers (said so under the section).
 * Styles: app/v2.css, "Minute One story".
 */
import type { ReactNode } from "react";
import Photo, { type PhotoName } from "@/components/Photo";

type Row = { label: string; h: string; body: string[]; quote: string; photo: PhotoName; screen: ReactNode };

const inbox = [
  { n: "Aarav S.", t: "Is the 2-bedroom on floor 9 still available?", at: "11:42 pm", r: "41s" },
  { n: "Meera K.", t: "How much is a laser consultation?", at: "10:58 pm", r: "37s" },
  { n: "Rohan P.", t: "Is the data science batch weekend-only?", at: "9:15 pm", r: "52s" },
  { n: "Sana M.", t: "Can I see a demo for a 20-person team?", at: "8:03 pm", r: "29s" },
  { n: "Kabir J.", t: "Do you have site visits on Sunday?", at: "7:31 pm", r: "44s" },
];

function Inbox() {
  return (
    <div className="ms-screen">
      <p className="ms-title">Chats</p>
      <p className="ms-search">Search enquiries</p>
      <ul className="ms-inbox">
        {inbox.map((c) => (
          <li key={c.n}>
            <span className="ms-av">{c.n[0]}</span>
            <span className="ms-inbox__txt"><b>{c.n}</b><small>{c.t}</small></span>
            <span className="ms-inbox__meta"><small>{c.at}</small><em>Replied in {c.r}</em></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Handoff() {
  return (
    <div className="ms-screen">
      <p className="ms-back">‹ Lead summary</p>
      <div className="ms-card">
        <div className="ms-card__top"><span className="ms-av ms-av--lg">M</span><span><b>Meera K.</b><small>From an Instagram ad · 10:58 pm</small></span></div>
        <span className="ms-hot">Ready for your team</span>
        <dl className="ms-dl">
          <div><dt>Looking for</dt><dd>Laser treatment consultation</dd></div>
          <div><dt>Timing</dt><dd>This week</dd></div>
          <div><dt>Questions answered</dt><dd>Price, preparation, parking</dd></div>
          <div><dt>Next step</dt><dd className="ms-ok">Consultation booked · Thu 4:00 pm</dd></div>
          <div><dt>Assigned to</dt><dd>Front desk · reply by 9:30 am</dd></div>
        </dl>
        <span className="ms-btn">Open the conversation</span>
      </div>
    </div>
  );
}

const week = [34, 52, 41, 63, 48, 29, 37];

function Report() {
  return (
    <div className="ms-screen">
      <p className="ms-title">This week</p>
      <div className="ms-big"><b>38s</b><small>median first reply</small></div>
      <div className="ms-tiles">
        <span><b>214</b><small>enquiries</small></span>
        <span><b>100%</b><small>answered</small></span>
        <span><b>61</b><small>qualified</small></span>
        <span><b>23</b><small>visits booked</small></span>
      </div>
      <p className="ms-chart__h">Enquiries by day</p>
      <div className="ms-chart" aria-hidden="true">
        {week.map((v, i) => <i key={i} style={{ height: `${(v / 63) * 100}%` }} />)}
      </div>
      <p className="ms-chart__x"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></p>
    </div>
  );
}

const rows: Row[] = [
  {
    label: "The problem",
    h: "What if no enquiry ever had to wait for a reply?",
    body: [
      "Most enquiries arrive in the evening and at weekends, when nobody is at the desk. By the time someone replies the next morning, the buyer has already spoken to two other businesses.",
      "The first business to answer usually gets the visit, the consultation or the demo. The rest get a polite \"we've decided\".",
    ],
    quote: "A reply in the first minute, not the next morning.",
    photo: "real-estate-visit",
    screen: <Inbox />,
  },
  {
    label: "The idea",
    h: "One agent at the front door. Your team on the conversations that matter.",
    body: [
      "Minute One answers every enquiry on WhatsApp from the information you approve: prices, availability, timings, preparation. It asks one useful question at a time and books the next step.",
      "When a lead is ready, your team gets a summary with what was asked, what was answered and what was booked, so the person who takes over starts from where the conversation is.",
    ],
    quote: "Your team starts every conversation already knowing the answers.",
    photo: "clinic-reception",
    screen: <Handoff />,
  },
  {
    label: "The result",
    h: "Every enquiry answered, counted and handed on.",
    body: [
      "Each week you see how fast enquiries were answered, how many were qualified and how many turned into a booked visit, consultation, counselling call or demo.",
      "We agree that number with you before the pilot starts, so the 60 days end with a clear answer, not a feeling.",
    ],
    quote: "One number that matters, reported every week.",
    photo: "counselling-session",
    screen: <Report />,
  },
];

export default function MinuteStory() {
  return (
    <section className="ms" aria-label="Minute One, from problem to result">
      <div className="z-wrap">
        {rows.map((r, i) => (
          <article key={r.label} className={`ms-row${i % 2 ? " ms-row--flip" : ""}`}>
            <div className="ms-copy">
              <p className="ms-label">{r.label}</p>
              <h2 className="ms-h">{r.h}</h2>
              {r.body.map((p) => <p key={p.slice(0, 24)} className="ms-p">{p}</p>)}
              <p className="ms-quote">&ldquo;{r.quote}&rdquo;</p>
            </div>
            <div className="ms-vis">
              <Photo name={r.photo} className="ms-photo" sizes="(max-width: 900px) 100vw, 40vw" alt="" />
              <div className="ms-phone" aria-hidden="true">
                <span className="ms-island" />
                <p className="ms-status"><span>9:41</span><span>●●● ▮</span></p>
                {r.screen}
              </div>
            </div>
          </article>
        ))}
        <p className="ms-note">Illustrative screens with sample names and numbers.</p>
      </div>
    </section>
  );
}
