import { Mail } from "./Icons";
import { mailHref } from "@/lib/site";
import Cta from "@/components/Cta";

export default function CtaBand({
  title = "Tell us what you want to build.",
  text = "A 30-minute call is enough to tell you whether we're the right team, what it would take and roughly what it would cost.",
  topic,
  mail = mailHref(),
}: {
  title?: string;
  text?: string;
  topic?: string;
  mail?: string;
}) {
  return (
    <section className="section dark" aria-label="Start a project">
      <div className="wrap cta-band">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead" style={{ marginTop: 20 }}>{text}</p>
        </div>
        <div className="cta-band__actions">
          <Cta href={topic ? `/contact?topic=${topic}` : "/contact"} size="lg" dark>Start a project</Cta>
          <Cta href={mail} kind="secondary" size="lg" dark icon={<Mail className="ico" />} arrow={false} analytics="email_click">Email us</Cta>
        </div>
      </div>
    </section>
  );
}
