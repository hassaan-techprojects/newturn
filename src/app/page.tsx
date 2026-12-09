import Link from "next/link";
import { ArrowRight, ShieldCheck, Wallet, Truck, Smartphone, CheckCircle2 } from "lucide-react";

const brands = ["Apple", "Samsung", "OnePlus", "Google Pixel", "Nothing", "Vivo", "OPPO", "Xiaomi"];
const steps = [
  { icon: Smartphone, title: "Choose your phone", copy: "Select your 5G smartphone and its variant." },
  { icon: CheckCircle2, title: "Tell us its condition", copy: "Answer a few simple questions about your device." },
  { icon: Wallet, title: "Get your estimate", copy: "See a clear price estimate before you continue." },
  { icon: Truck, title: "Arrange pickup", copy: "Submit your request and coordinate the next step." }
];

export default function HomePage() {
  return <>
    <nav className="navbar navbar-expand-lg site-nav"><div className="container">
      <Link className="brand-mark" href="/"><span className="brand-symbol">N</span> newturn</Link>
      <button className="navbar-toggler border-light" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon" /></button>
      <div className="collapse navbar-collapse" id="mainNav"><div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
        <Link className="nav-link nav-link-custom" href="#how-it-works">How it works</Link><Link className="nav-link nav-link-custom" href="#brands">Brands</Link><Link className="nav-link nav-link-custom" href="/account">Account</Link><Link className="btn btn-amber ms-lg-2" href="/account">Sell your phone <ArrowRight size={16} className="ms-1" /></Link>
      </div></div>
    </div></nav>
    <main>
      <section className="hero"><div className="container"><div className="row align-items-center g-5">
        <div className="col-lg-6"><div className="eyebrow mb-4">✦ A smarter way to sell</div><h1 className="hero-title mb-4">Your old phone.<br/><span>A better value.</span></h1><p className="hero-copy mb-4">Turn your used 5G smartphone into value. Get a transparent estimate, understand the process, and take the next step with confidence.</p>
          <div className="d-flex flex-wrap gap-3 align-items-center"><Link href="/account" className="btn btn-amber">Get your phone estimate <ArrowRight size={17} className="ms-2" /></Link><a href="#how-it-works" className="fw-bold">See how it works ↓</a></div>
          <div className="d-flex flex-wrap gap-4 mt-5 small fw-semibold text-secondary"><span><ShieldCheck size={17} className="me-2"/>Transparent process</span><span><CheckCircle2 size={17} className="me-2"/>No obligation estimate</span></div>
        </div>
        <div className="col-lg-6"><div className="hero-visual"><div className="float-tag top">✦ Fair value, clearly shown</div><div className="phone-art"/><div className="float-tag bottom">Your next upgrade starts here ↗</div></div></div>
      </div></div></section>
      <section className="py-4 bg-white border-top border-bottom" id="brands"><div className="container"><div className="d-flex flex-wrap align-items-center justify-content-between gap-3"><span className="small text-secondary fw-bold text-uppercase">Popular phone brands</span>{brands.map(brand => <span className="brand-chip" key={brand}>{brand}</span>)}</div></div></section>
      <section className="section-pad" id="how-it-works"><div className="container"><div className="text-center mb-5"><div className="eyebrow mb-3">Simple by design</div><h2 className="section-title">Selling your phone, made easy.</h2><p className="muted mt-3">A clear journey from your device details to a pickup request.</p></div><div className="row g-4">{steps.map((step, index) => { const Icon = step.icon; return <div className="col-md-6 col-xl-3" key={step.title}><div className="surface-card"><div className="d-flex justify-content-between align-items-center mb-4"><div className="icon-tile"><Icon size={23}/></div><span className="fw-bold text-secondary">0{index + 1}</span></div><h3 className="h5 fw-bold">{step.title}</h3><p className="muted mb-0">{step.copy}</p></div></div>; })}</div></div></section>
      <section className="pb-5"><div className="container"><div className="dark-band d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4"><div><div className="text-uppercase small fw-bold mb-2" style={{color:"var(--amber)"}}>Ready when you are</div><h2 className="h1 fw-bold mb-2">Give your phone a new turn.</h2><p className="mb-0 text-white-50">Start with a few details. No pressure, just a clear estimate.</p></div><Link href="/account" className="btn btn-amber flex-shrink-0">Start selling <ArrowRight size={17} className="ms-2"/></Link></div></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="row g-4 pb-4"><div className="col-md-6"><div className="brand-mark mb-3"><span className="brand-symbol">N</span> newturn</div><p className="text-white-50" style={{maxWidth:380}}>A simpler, more transparent way to sell your used 5G smartphone.</p></div><div className="col-md-3"><h6 className="text-white fw-bold">Explore</h6><div className="d-flex flex-column gap-2 small"><Link href="#how-it-works">How it works</Link><Link href="#brands">Brands</Link><Link href="/account">Account</Link></div></div><div className="col-md-3"><h6 className="text-white fw-bold">Your account</h6><Link className="small" href="/account">Sign in or create account</Link></div></div><hr className="border-light opacity-25"/><div className="small text-white-50">© {new Date().getFullYear()} NewTurn. All rights reserved.</div></div></footer>
  </>;
}