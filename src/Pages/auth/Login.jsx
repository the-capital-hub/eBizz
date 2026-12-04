import React, { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Headset, LayoutDashboard } from "lucide-react";
import "./Auth.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    setMessage("Your login form is ready. Connect this page to your authentication API to sign in.");
  };

  return (
    <main className="eb-auth eb-auth-login">
      <section className="eb-auth-shell">
        <div className="eb-auth-visual">
          <div className="eb-auth-visual-content">
            <a href="/" className="eb-auth-logo" aria-label="eBizz Software home">
              <img src="/images/logo2.png" alt="eBizz Software" />
            </a>
            <span className="eb-auth-eyebrow"><i /> SMART BUSINESS SOLUTIONS</span>
            <h1>Your Business<br /><em>Our Priority</em></h1>
            <p className="eb-auth-visual-description">Sign in to access your account and manage your business with powerful ERP and CRM solutions.</p>
            <div className="eb-auth-benefits">
              <div><span><LayoutDashboard size={21} /></span><p><strong>Access your dashboard</strong><small>View reports, updates and manage operations</small></p></div>
              <div><span><ShieldCheck size={21} /></span><p><strong>Secure and reliable</strong><small>Your data is protected with care</small></p></div>
              <div><span><Headset size={21} /></span><p><strong>Dedicated support</strong><small>Our team is available to help</small></p></div>
            </div>
          </div>
          <div className="eb-auth-visual-image">
            <img src="/images/auth/auth-login.webp" alt="Laptop displaying a business management dashboard" />
          </div>
          <div className="eb-auth-visual-tagline">Building smarter businesses<br />together</div>
          <span className="eb-auth-corner auth-corner-top" />
          <span className="eb-auth-corner auth-corner-bottom" />
        </div>

        <div className="eb-auth-form-side">
          <div className="eb-auth-form-inner">
            <div className="eb-auth-mobile-logo">
              <img src="/images/ebizz-logo.png" alt="eBizz Software" />
            </div>
            <span className="eb-auth-welcome">WELCOME BACK</span>
            <h2>Login to Your Account</h2>
            <p className="eb-auth-form-intro">Enter your credentials to access your eBizz dashboard and continue your journey.</p>

            <form className="eb-auth-form" onSubmit={submit}>
              <label htmlFor="login-email">Email Address <b>*</b></label>
              <div className="eb-auth-input">
                <Mail size={19} />
                <input id="login-email" name="email" type="email" autoComplete="email" placeholder="Enter your email address" value={form.email} onChange={update} required />
              </div>

              <label htmlFor="login-password">Password <b>*</b></label>
              <div className="eb-auth-input">
                <LockKeyhole size={19} />
                <input id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={update} required />
                <button type="button" className="eb-auth-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="eb-auth-options">
                <label className="eb-auth-remember"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> <span>Remember me</span></label>
                <a href="/forgot-password">Forgot password?</a>
              </div>

              <button className="eb-auth-submit" type="submit">Login <ArrowRight size={19} /></button>
              {message && <p className="eb-auth-feedback" role="status">{message}</p>}
            </form>

            <div className="eb-auth-divider"><span />OR<span /></div>
            <button className="eb-auth-social" type="button" onClick={() => setMessage("Google sign in needs to be connected to your authentication provider.")}>
              <span className="eb-auth-google-mark">G</span> Continue with Google
            </button>
            <p className="eb-auth-switch">Don’t have an account? <a href="/signup">Create one</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
