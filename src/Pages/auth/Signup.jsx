import React, { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound, Phone, Building2, Layers, ShieldCheck, Headset, Grid2X2 } from "lucide-react";
import "./Auth.css";

const businessTypes = ["General Trading", "Manufacturing", "Retail", "Restaurant / Cafe", "Services", "Wholesale & Distribution", "Other"];

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", mobile: "", company: "", businessType: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setMessage("Your passwords do not match. Please check and try again.");
      return;
    }
    setMessage("Your account form is ready. Connect this page to your registration API to create an account.");
  };

  return (
    <main className="eb-auth eb-auth-signup">
      <section className="eb-auth-shell">
        <div className="eb-auth-visual">
          <div className="eb-auth-visual-content">
            <a href="/" className="eb-auth-logo" aria-label="eBizz Software home">
              <img src="/images/logo2.png" alt="eBizz Software" />
            </a>
            <span className="eb-auth-eyebrow"><i /> GET STARTED TODAY</span>
            <h1>Build, Grow<br /><em>Succeed.</em></h1>
            <p className="eb-auth-visual-description">Bring your business operations together with software solutions designed around the way you work.</p>
            <div className="eb-auth-benefits">
              <div><span><Grid2X2 size={21} /></span><p><strong>Business solutions</strong><small>ERP, CRM, POS and more</small></p></div>
              <div><span><ShieldCheck size={21} /></span><p><strong>Secure and reliable</strong><small>Business information in one place</small></p></div>
              <div><span><Headset size={21} /></span><p><strong>Dedicated support</strong><small>Guidance when you need it</small></p></div>
            </div>
          </div>
          <div className="eb-auth-visual-image">
            <img src="/images/auth/auth-signup.webp" alt="Laptop showing business software dashboard" />
          </div>
          <div className="eb-auth-visual-tagline">Build smarter.<br />Grow stronger.</div>
          <span className="eb-auth-corner auth-corner-top" />
          <span className="eb-auth-corner auth-corner-bottom" />
        </div>

        <div className="eb-auth-form-side">
          <div className="eb-auth-form-inner eb-auth-signup-inner">
            <div className="eb-auth-mobile-logo">
              <img src="/images/ebizz-logo.png" alt="eBizz Software" />
            </div>
            <span className="eb-auth-welcome">GET STARTED WITH EBIZZ</span>
            <h2>Create Your Account</h2>
            <p className="eb-auth-form-intro">Fill in your details to get started with eBizz.</p>

            <form className="eb-auth-form eb-auth-signup-form" onSubmit={submit}>
              <label htmlFor="signup-name">Full Name <b>*</b></label>
              <div className="eb-auth-input"><UserRound size={18} /><input id="signup-name" name="fullName" autoComplete="name" placeholder="Enter your full name" value={form.fullName} onChange={update} required /></div>

              <label htmlFor="signup-email">Email Address <b>*</b></label>
              <div className="eb-auth-input"><Mail size={18} /><input id="signup-email" name="email" type="email" autoComplete="email" placeholder="Enter your email address" value={form.email} onChange={update} required /></div>

              <label htmlFor="signup-mobile">Mobile Number <b>*</b></label>
              <div className="eb-auth-input"><Phone size={18} /><input id="signup-mobile" name="mobile" type="tel" autoComplete="tel" pattern="[0-9+() -]{7,18}" placeholder="Enter your mobile number" value={form.mobile} onChange={update} required /></div>

              <label htmlFor="signup-company">Company Name <b>*</b></label>
              <div className="eb-auth-input"><Building2 size={18} /><input id="signup-company" name="company" autoComplete="organization" placeholder="Enter your company name" value={form.company} onChange={update} required /></div>

              <label htmlFor="signup-business">Business Type <b>*</b></label>
              <div className="eb-auth-input"><Layers size={18} /><select id="signup-business" name="businessType" value={form.businessType} onChange={update} required><option value="">Select business type</option>{businessTypes.map(type => <option key={type} value={type}>{type}</option>)}</select></div>

              <label htmlFor="signup-password">Password <b>*</b></label>
              <div className="eb-auth-input"><LockKeyhole size={18} /><input id="signup-password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength="8" placeholder="Create a password" value={form.password} onChange={update} required /><button type="button" className="eb-auth-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>

              <label htmlFor="signup-confirm">Confirm Password <b>*</b></label>
              <div className="eb-auth-input"><LockKeyhole size={18} /><input id="signup-confirm" name="confirmPassword" type={showConfirm ? "text" : "password"} autoComplete="new-password" minLength="8" placeholder="Confirm your password" value={form.confirmPassword} onChange={update} required /><button type="button" className="eb-auth-eye" onClick={() => setShowConfirm(!showConfirm)} aria-label={showConfirm ? "Hide password" : "Show password"}>{showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>

              <button className="eb-auth-submit" type="submit">Create Account <ArrowRight size={19} /></button>
              {message && <p className="eb-auth-feedback" role="status">{message}</p>}
            </form>

            <div className="eb-auth-divider"><span />OR<span /></div>
            <button className="eb-auth-social" type="button" onClick={() => setMessage("Google sign in needs to be connected to your authentication provider.")}>
              <span className="eb-auth-google-mark">G</span> Continue with Google
            </button>
            <p className="eb-auth-switch">Already have an account? <a href="/login">Login</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
