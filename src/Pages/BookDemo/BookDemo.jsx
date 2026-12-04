import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Headphones,
  Laptop,
  Mail,
  Monitor,
  Phone,
  Settings2,
  UserRound,
  Building2,
  Layers3,
  BarChart3,
  FileText,
  X,
} from "lucide-react";
import "./BookDemo.css";

const businessTypes = [
  "General Trading",
  "Manufacturing",
  "Retail",
  "Wholesale and Distribution",
  "Restaurant and Cafe",
  "Services and Projects",
  "Other",
];

const softwareOptions = [
  "General Trading ERP",
  "Manufacturing ERP",
  "Retail POS Billing",
  "Project Services ERP",
  "CRM Software",
  "Accounting and Inventory",
  "eCommerce Solutions",
  "Not sure yet",
];

const timeOptions = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const benefits = [
  {
    icon: Monitor,
    title: "Understand the Product",
    text: "Explore key features and capabilities in a live session.",
  },
  {
    icon: Settings2,
    title: "See It for Your Business",
    text: "Get a walkthrough based on your industry and needs.",
  },
  {
    icon: BarChart3,
    title: "Evaluate the Impact",
    text: "Understand how the software can support daily operations.",
  },
  {
    icon: Headphones,
    title: "Talk to Our Experts",
    text: "Get your questions answered by our team.",
  },
];

export default function BookDemo() {
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    company: "",
    businessType: "",
    software: "",
    date: "",
    time: "",
    requirements: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, ""))) {
      nextErrors.mobile = "Enter a valid 10 digit mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.company.trim()) nextErrors.company = "Please enter your company name.";
    if (!form.businessType) nextErrors.businessType = "Please select your business type.";
    if (!form.software) nextErrors.software = "Please select a software solution.";
    if (!form.date) nextErrors.date = "Please select a preferred date.";
    if (!form.time) nextErrors.time = "Please select a preferred time.";
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      // Frontend only: connect this form to the booking API or CRM before launch.
    }
  };

  const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  return (
    <main className="ebd-page">
      <section className="ebd-hero">
        <div className="ebd-hero-copy">
          <span className="ebd-eyebrow"><span /> BOOK A DEMO</span>
          <h1>See <em>eBizz</em> in Action</h1>
          <p>
            Experience how eBizz Software can simplify your operations,
            improve efficiency, and support business growth with a
            personalised product demonstration.
          </p>
          <div className="ebd-hero-points">
            <div><Laptop /><span>Live Product<br />Walkthrough</span></div>
            <div><Settings2 /><span>Customised for<br />Your Business</span></div>
            <div><CheckCircle2 /><span>Expert<br />Guidance</span></div>
            <div><CalendarDays /><span>No Cost<br />No Obligation</span></div>
          </div>
        </div>
        <div className="ebd-hero-visual" role="img" aria-label="Business professionals reviewing software on a laptop">
          <div className="ebd-hero-image" />
          <div className="ebd-image-shade" />
        </div>
        <div className="ebd-hero-swoosh" />
      </section>

      <section className="ebd-booking-section" id="demo-form">
        <div className="ebd-benefits">
          <span className="ebd-section-kicker">PERSONALISED PRODUCT WALKTHROUGH</span>
          <h2>Why <em>Book a Demo?</em></h2>
          <div className="ebd-benefit-list">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article className="ebd-benefit" key={title}>
                <div className="ebd-benefit-icon"><Icon /></div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ebd-dashboard-scene" aria-label="Illustrative eBizz business dashboard">
            <div className="ebd-desk-plant"><span /><span /><span /></div>
            <div className="ebd-laptop">
              <div className="ebd-laptop-screen">
                <div className="ebd-dash-sidebar">
                  <b>eBizz</b><i /> <i /> <i /> <i /> <i />
                </div>
                <div className="ebd-dash-content">
                  <strong>Business Overview</strong>
                  <div className="ebd-dash-stats"><span /><span /><span /></div>
                  <div className="ebd-dash-chart"><i /><i /><i /><i /><i /><i /><i /></div>
                </div>
              </div>
              <div className="ebd-laptop-base" />
            </div>
            <div className="ebd-coffee">eBizz<br /><small>Software</small></div>
          </div>
        </div>

        <div className="ebd-form-card">
          {!submitted ? (
            <>
              <div className="ebd-form-heading">
                <span className="ebd-section-kicker">LET’S FIND THE RIGHT SOLUTION</span>
                <h2>Book Your <em>Free Demo</em></h2>
                <p>Share a few details and our team will get in touch to arrange a personalised demo.</p>
              </div>
              <form className="ebd-form" onSubmit={handleSubmit} noValidate>
                <div className="ebd-field">
                  <label htmlFor="ebd-fullName">Full Name <b>*</b></label>
                  <div className="ebd-input-wrap"><UserRound /><input id="ebd-fullName" name="fullName" value={form.fullName} onChange={updateField} placeholder="Enter your full name" autoComplete="name" /></div>
                  {errors.fullName && <small className="ebd-error">{errors.fullName}</small>}
                </div>
                <div className="ebd-field">
                  <label htmlFor="ebd-mobile">Mobile Number <b>*</b></label>
                  <div className="ebd-input-wrap"><Phone /><input id="ebd-mobile" name="mobile" value={form.mobile} onChange={updateField} placeholder="Enter your mobile number" inputMode="numeric" maxLength={10} autoComplete="tel" /></div>
                  {errors.mobile && <small className="ebd-error">{errors.mobile}</small>}
                </div>
                <div className="ebd-field">
                  <label htmlFor="ebd-email">Email Address <b>*</b></label>
                  <div className="ebd-input-wrap"><Mail /><input id="ebd-email" type="email" name="email" value={form.email} onChange={updateField} placeholder="Enter your email address" autoComplete="email" /></div>
                  {errors.email && <small className="ebd-error">{errors.email}</small>}
                </div>
                <div className="ebd-field">
                  <label htmlFor="ebd-company">Company Name <b>*</b></label>
                  <div className="ebd-input-wrap"><Building2 /><input id="ebd-company" name="company" value={form.company} onChange={updateField} placeholder="Enter your company name" autoComplete="organization" /></div>
                  {errors.company && <small className="ebd-error">{errors.company}</small>}
                </div>
                <div className="ebd-field">
                  <label htmlFor="ebd-businessType">Business Type <b>*</b></label>
                  <div className="ebd-input-wrap"><Layers3 /><select id="ebd-businessType" name="businessType" value={form.businessType} onChange={updateField}><option value="">Select business type</option>{businessTypes.map((item) => <option key={item}>{item}</option>)}</select></div>
                  {errors.businessType && <small className="ebd-error">{errors.businessType}</small>}
                </div>
                <div className="ebd-field">
                  <label htmlFor="ebd-software">Interested Software <b>*</b></label>
                  <div className="ebd-input-wrap"><Monitor /><select id="ebd-software" name="software" value={form.software} onChange={updateField}><option value="">Select software</option>{softwareOptions.map((item) => <option key={item}>{item}</option>)}</select></div>
                  {errors.software && <small className="ebd-error">{errors.software}</small>}
                </div>
                <div className="ebd-field">
                  <label htmlFor="ebd-date">Preferred Demo Date <b>*</b></label>
                  <div className="ebd-input-wrap"><CalendarDays /><input id="ebd-date" type="date" name="date" min={minDate} value={form.date} onChange={updateField} /></div>
                  {errors.date && <small className="ebd-error">{errors.date}</small>}
                </div>
                <div className="ebd-field">
                  <label htmlFor="ebd-time">Preferred Time <b>*</b></label>
                  <div className="ebd-input-wrap"><Clock3 /><select id="ebd-time" name="time" value={form.time} onChange={updateField}><option value="">Select time</option>{timeOptions.map((item) => <option key={item}>{item}</option>)}</select></div>
                  {errors.time && <small className="ebd-error">{errors.time}</small>}
                </div>
                <div className="ebd-field ebd-field-full">
                  <label htmlFor="ebd-requirements">Additional Requirements <span>(Optional)</span></label>
                  <div className="ebd-input-wrap ebd-textarea-wrap"><FileText /><textarea id="ebd-requirements" name="requirements" value={form.requirements} onChange={updateField} placeholder="Tell us about your specific requirements or any questions..." rows="3" /></div>
                </div>
                <button className="ebd-submit" type="submit">Book a Demo Now <ArrowRight /></button>
                <p className="ebd-form-note">By submitting this form, you agree to be contacted by the eBizz team about your demo request.</p>
              </form>
            </>
          ) : (
            <div className="ebd-success">
              <div className="ebd-success-icon"><CheckCircle2 /></div>
              <span className="ebd-section-kicker">REQUEST RECORDED</span>
              <h2>Thank You, <em>{form.fullName.split(" ")[0]}!</em></h2>
              <p>Your demo request has been validated in this preview. The form is not yet connected to the eBizz booking system, so no request has been sent to the team.</p>
              <div className="ebd-summary">
                <span><b>Software</b>{form.software}</span>
                <span><b>Preferred date</b>{form.date}</span>
                <span><b>Preferred time</b>{form.time}</span>
              </div>
              <button className="ebd-submit" type="button" onClick={() => setSubmitted(false)}>Edit Request <ArrowRight /></button>
            </div>
          )}
        </div>
      </section>

      <section className="ebd-process">
        <div className="ebd-process-intro">
          <span className="ebd-section-kicker">SIMPLE AND STRAIGHTFORWARD</span>
          <h2>How It <em>Works</em></h2>
          <p>Get a personalised demo in just a few simple steps.</p>
        </div>
        <div className="ebd-step">
          <div className="ebd-step-icon"><CalendarDays /></div>
          <span className="ebd-step-number">01</span>
          <h3>Submit Your Request</h3>
          <p>Fill in the demo booking form with your details.</p>
        </div>
        <div className="ebd-step-arrow"><ArrowRight /></div>
        <div className="ebd-step">
          <div className="ebd-step-icon"><Headphones /></div>
          <span className="ebd-step-number">02</span>
          <h3>Get a Confirmation</h3>
          <p>Our team can confirm the demo schedule with you.</p>
        </div>
        <div className="ebd-step-arrow"><ArrowRight /></div>
        <div className="ebd-step">
          <div className="ebd-step-icon"><Laptop /></div>
          <span className="ebd-step-number">03</span>
          <h3>Attend the Live Demo</h3>
          <p>Explore the software and discuss your business needs.</p>
        </div>
      </section>

      <section className="ebd-bottom-cta">
        <div><span className="ebd-section-kicker">READY TO GET STARTED?</span><h2>Let’s find the right fit for <em>your business.</em></h2></div>
        <a href="tel:+919916361104"><Phone /> Talk to Our Team</a>
      </section>
    </main>
  );
}
