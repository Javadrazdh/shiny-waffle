"use client";

import { useState, type FormEvent, type ReactNode } from "react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const WHATSAPP = "https://wa.me/989122703669?text=";
const href = (path: string) => `${BASE_PATH}${path}` || "/";
const asset = (path: string) => `${BASE_PATH}${path}`;

const transactionTypes = [
  { id: "sale", title: "عرضهٔ ملک", sub: "ثبت دارایی برای فروش", icon: "↗" },
  { id: "buy", title: "درخواست خرید", sub: "تعریف نیاز و معیار جست‌وجو", icon: "⌕" },
  { id: "buy_exchange", title: "خرید همراه با معاوضه", sub: "ترکیب ملک و سرمایه", icon: "⇄" },
  { id: "development_partnership", title: "مشارکت در ساخت", sub: "اتصال مالک و سازنده", icon: "⌂" },
  { id: "exchange", title: "تهاتر و معاملهٔ ترکیبی", sub: "طراحی مسیر معامله", icon: "◇" },
  { id: "investment", title: "فرصت سرمایه‌گذاری", sub: "معرفی مسیر سرمایه‌گذاری ملکی", icon: "◈" },
] as const;

const typeNames: Record<string, string> = Object.fromEntries(transactionTypes.map((item) => [item.id, item.title]));
type Props = { route: string };

export default function MolakSite({ route }: Props) {
  const [formSentToWhatsApp, setFormSentToWhatsApp] = useState(false);
  const kind = route.startsWith("submit/") ? route.slice("submit/".length) : route;
  const isForm = Boolean(typeNames[kind]) || kind === "membership" || kind === "feedback";
  const title = typeNames[kind] || (kind === "membership" ? "درخواست عضویت حرفه‌ای" : "ارسال بازخورد");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const entries = Array.from(formData.entries()).filter(([, value]) => String(value).trim() !== "");
    const details = entries.map(([key, value]) => `${fieldNames[key] || saleFieldNames[key] || key}: ${String(value).trim()}`).join("\n");
    const message = `سلام، برای «${title}» در وب‌سایت ${"MOLAK BARTAR | مولاک برتر"} درخواست دارم.\n\n${details}\n\nاین پیام در وب‌سایت ذخیره نشده و فقط با اقدام من در واتساپ ارسال خواهد شد.`;
    setFormSentToWhatsApp(true);
    window.location.assign(`${WHATSAPP}${encodeURIComponent(message)}`);
  }

  if (route === "fa") return <Shell active="home"><Home /></Shell>;
  if (route === "opportunities") return <Shell active="opportunities"><Opportunities /></Shell>;
  if (isForm) return <Shell active={kind === "membership" ? "membership" : kind === "feedback" ? "feedback" : "submit"}><FormPage kind={kind} title={title} submitted={formSentToWhatsApp} onSubmit={handleSubmit} /></Shell>;
  if (route === "not-found") return <Shell><main className="container page-pad"><div className="empty-card"><div className="eyebrow">404 · صفحه پیدا نشد</div><h1>این مسیر در دسترس نیست.</h1><a className="button button-primary" href={href("/")}>بازگشت به صفحهٔ اصلی</a></div></main></Shell>;
  return <Shell active="home"><Home /></Shell>;
}

const fieldNames: Record<string, string> = {
  name: "نام و نام خانوادگی", phone: "شمارهٔ تماس", role: "نقش حرفه‌ای", organization: "مجموعه یا شرکت", province: "استان", city: "شهر", experience: "حوزهٔ فعالیت و تجربه", area: "موضوع بازخورد", rating: "امتیاز", message: "متن بازخورد", contact: "راه تماس", title: "عنوان کوتاه", propertyType: "نوع ملک", locationScope: "محدودهٔ مکانی", priceMin: "حداقل قیمت (تومان)", priceMax: "حداکثر قیمت (تومان)", areaMin: "حداقل متراژ (مترمربع)", areaMax: "حداکثر متراژ (مترمربع)", description: "شرح فرصت", dealTerms: "شرایط معامله یا معاوضه", mediaUrl: "پیوند عکس یا ویدئو", contactName: "نام تماس", contactPhone: "شمارهٔ تماس", audience: "مخاطبان موردنظر", privacyLevel: "سطح محرمانگی", consent: "موافقت با ارسال درخواست",
};

const saleFieldNames: Record<string, string> = {
  totalArea: "متراژ کل (مترمربع)", totalPrice: "قیمت کل (تومان)", pricePerMeter: "قیمت هر مترمربع (تومان)", yearBuilt: "سال ساخت", bedrooms: "تعداد خواب", floor: "طبقه", facadePosition: "وضعیت نسبت به نما", unitCount: "تعداد واحد در کل", unitsPerFloor: "تعداد واحد در هر طبقه", address: "نشانی", buildingName: "نام آپارتمان", ownerName: "نام مالک", ownerPhone: "شمارهٔ تماس مالک",
};

function Shell({ children, active }: { children: ReactNode; active?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href={href("/")} aria-label="مولاک برتر، صفحهٔ اصلی"><img src={asset("/molak-bartar-mark.svg")} alt=""/><span><b>مولاک برتر</b><small>MOLAK BARTAR</small></span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} onClick={(e) => { const nav = document.querySelector(".nav-links"); if (nav) nav.classList.toggle("nav-open"); setMenuOpen(!menuOpen); }} aria-label="باز و بسته کردن منو">☰</button>
      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="ناوبری اصلی"><a className={active === "home" ? "current" : ""} href={href("/")}>خانه</a><a className={active === "opportunities" ? "current" : ""} href={href("/opportunities/")}>فرصت‌ها</a><a className={active === "membership" ? "current" : ""} href={href("/membership/")}>عضویت حرفه‌ای</a><a className={active === "feedback" ? "current" : ""} href={href("/feedback/")}>بازخورد</a><a className="button button-primary nav-cta" href={href("/submit/sale/")}>ثبت درخواست <span aria-hidden="true">↗</span></a></nav>
    </div></header>
    {children}
    <footer className="site-footer"><div className="container footer-grid"><div><a className="brand brand-footer" href={href("/")}><img src={asset("/molak-bartar-mark.svg")} alt=""/><span><b>مولاک برتر</b><small>MOLAK BARTAR</small></span></a><p>شبکه‌ای برای گفت‌وگویی روشن‌تر میان مالکان، خریداران، سازندگان و سرمایه‌گذاران.</p></div><div className="footer-links"><a href={href("/opportunities/")}>فرصت‌های عمومی</a><a href={href("/membership/")}>درخواست عضویت</a><a href={href("/feedback/")}>ارسال بازخورد</a></div><p className="footer-note">نسخهٔ ایستا · هیچ اطلاعاتی در این وب‌سایت ذخیره نمی‌شود.<br/>پیام واتساپ تنها پس از اقدام و ارسال شما به مقصد می‌رسد.</p></div><div className="container copyright"><span>© مولاک برتر</span><span className="latin">MOLAK BARTAR</span></div></footer>
    <div className="mobile-dock"><a href={href("/")}>خانه</a><a href={href("/opportunities/")}>فرصت‌ها</a><a href={href("/submit/sale/")}>ثبت درخواست</a></div>
  </>;
}

function Home() {
  return <main>
    <section className="hero"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="container hero-inner">
      <div className="hero-copy"><div className="eyebrow eyebrow-light"><i/> PRIVATE REAL ESTATE NETWORK</div><h1>دارایی ملکی‌تان را<br/><em>به فرصت مناسب</em><br/>متصل کنید.</h1><p>شبکه‌ای تخصصی برای مالکان، خریداران، سازندگان و سرمایه‌گذارانی که در پی مسیری روشن‌تر برای معامله و همکاری هستند.</p><div className="hero-actions"><a className="button button-gold" href={href("/submit/sale/")}>شروع یک گفت‌وگوی حرفه‌ای <span>↗</span></a><a className="button button-ghost" href={href("/opportunities/")}>مرور فرصت‌ها</a></div><div className="hero-points"><span>◇ اطلاعات سنجیده</span><span>◇ محرمانگی روشن</span></div></div>
      <div className="hero-art" aria-label="طرح هندسی الهام‌گرفته از معماری"><div className="art-frame"><img className="hero-photo" src={asset("/images/hero.jpg")} alt="ویلای مدرن در میان فضای سبز"/><div className="art-caption"><span className="latin">MOLAK BARTAR</span><b>شبکه، نه تابلوی آگهی</b></div></div><div className="art-seal"><span>MB</span><small>PROPERTY<br/>NETWORK</small></div></div>
    </div><div className="hero-foot"><span>01 / یک شبکهٔ تخصصی</span><span>فرصت دقیق · مخاطب حرفه‌ای · مسیر روشن</span></div></section>

    <section className="container intro-section"><div className="intro-heading"><div><div className="eyebrow">A CURATED NETWORK</div><h2>بازار ملک،<br/>با گفت‌وگویی حرفه‌ای‌تر.</h2></div><p>مولاک برتر بستر یک ثبت‌نام عمومی یا بانک آگهی نیست. این نسخه راهی ساده برای آغاز مکالمه است: درخواست شما در پیام واتساپ آماده می‌شود و تنها پس از اقدام خودتان ارسال خواهد شد.</p></div>
      <div className="principles"><article><span>01</span><h3>خواستهٔ روشن</h3><p>جزئیات ملک، نیاز خرید، سرمایه‌گذاری یا مشارکت را در قالبی منظم بیان کنید.</p></article><article className="principle-gold"><span>02</span><h3>تماس مستقیم</h3><p>فرم‌ها اطلاعات را در همین مرورگر نگه نمی‌دارند؛ واتساپ فقط با کلیک شما باز می‌شود.</p></article><article className="principle-dark"><span>03</span><h3>شفافیت واقعی</h3><p>تا فراهم‌شدن سامانهٔ ثبت و بررسی، هیچ فرصت یا پروندهٔ ساختگی نمایش داده نمی‌شود.</p></article></div></section>

    <section className="container paths-section"><div className="section-top"><div><div className="eyebrow">TRANSACTION PATHS</div><h2>یک شبکه، شش مسیر تخصصی</h2></div><a className="text-link" href={href("/membership/")}>عضویت حرفه‌ای <span>←</span></a></div><div className="path-grid">{transactionTypes.map((item, index) => <a key={item.id} className={`path-card path-${index + 1}`} href={href(`/submit/${item.id}/`)}><span className="path-icon">{item.icon}</span><span className="path-arrow">↗</span><h3>{item.title}</h3><p>{item.sub}</p></a>)}</div></section>

    <section className="container split-feature"><div className="feature-panel"><span className="eyebrow eyebrow-light">PARTNERSHIP & DEVELOPMENT</span><h2>از زمین و سرمایه،<br/>تا پروژهٔ قابل‌بررسی.</h2><a href={href("/submit/development_partnership/")}>پیشنهاد مشارکت در ساخت <span>↗</span></a><div className="feature-lines"/></div><div className="feature-aside"><div className="mini-panel"><span className="eyebrow">PROFESSIONAL MEMBERSHIP</span><h3>به شبکهٔ حرفه‌ای بپیوندید</h3><p>برای سازندگان، سرمایه‌گذاران و فعالان بازار ملک.</p><a className="button button-dark" href={href("/membership/")}>درخواست عضویت</a></div><div className="mini-note"><span>۰۱</span><p>هیچ فرم یا اطلاعات شخصی در سایت ذخیره نمی‌شود.</p></div></div></section>

    <section className="container closing-cta"><div><div className="eyebrow">A DIRECT CONVERSATION</div><h2>گفت‌وگو را با اطلاعات روشن آغاز کنید.</h2><p>فرم را تکمیل کنید تا پیام پیشنهادی در واتساپ آماده شود؛ ارسال نهایی همیشه با شماست.</p></div><div className="cta-buttons"><a className="button button-dark" href={href("/submit/sale/")}>ثبت درخواست <span>↗</span></a><a className="button button-outline" href={href("/feedback/")}>ارسال بازخورد</a></div></section>
  </main>;
}

function Opportunities() {
  return <main className="container page-pad"><div className="page-heading"><div className="eyebrow">CURATED OPPORTUNITIES</div><h1>فرصت‌های شبکه</h1><p>در این نسخهٔ ایستا هیچ آگهی یا فرصت عمومی منتشر نشده است. برای دریافت اطلاعات به‌روز، درخواست خود را از مسیر واتساپ بفرستید.</p></div><div className="empty-card"><div className="empty-symbol">◇</div><div className="eyebrow">NO PUBLIC RECORDS</div><h2>هنوز فرصتی برای نمایش عمومی در دسترس نیست.</h2><p>برای پرهیز از نمایش اطلاعات ساختگی، این فهرست عمداً خالی است. می‌توانید درخواست خرید یا فروش را برای گفت‌وگو آماده کنید.</p><div className="empty-actions"><a className="button button-primary" href={href("/submit/sale/")}>ثبت ملک برای فروش</a><a className="button button-outline" href={href("/submit/buy/")}>ثبت درخواست خرید</a></div></div></main>;
}

function FormPage({ kind, title, submitted, onSubmit }: { kind: string; title: string; submitted: boolean; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  const isMembership = kind === "membership";
  const isFeedback = kind === "feedback";
  const isBuyOrPartnership = kind === "buy" || kind === "buy_exchange" || kind === "development_partnership";
  return <main className="container page-pad"><div className="form-layout"><aside className="form-aside"><div className="eyebrow eyebrow-light">{isMembership ? "PROFESSIONAL MEMBERSHIP" : isFeedback ? "YOUR FEEDBACK MATTERS" : "OPPORTUNITY SUBMISSION"}</div><h1>{title}</h1><p>{isMembership ? "برای آشنایی با زمینهٔ فعالیت و درخواست عضویت در شبکه، اطلاعات حرفه‌ای خود را بنویسید." : isFeedback ? "پیشنهاد یا بازخورد خود را دربارهٔ سایت و تجربهٔ استفاده با ما در میان بگذارید." : "فرم را با اطلاعات لازم تکمیل کنید. هیچ‌یک از داده‌ها در این وب‌سایت ذخیره نمی‌شود."}</p><div className="aside-rule"/><div className="aside-note"><span>نکتهٔ مهم</span><p>با فشردن دکمه، واتساپ باز می‌شود و متن پیام از پیش آماده خواهد بود. برای ارسال نهایی باید در خود واتساپ تأیید کنید.</p></div><a className="aside-back" href={href("/opportunities/")}>مشاهدهٔ فرصت‌های عمومی <span>↗</span></a></aside>
    <section className="form-card"><div className="form-card-heading"><span className="step-number">01</span><div><h2>اطلاعات درخواست</h2><p>فیلدهای ستاره‌دار را تکمیل کنید.</p></div></div>
    {submitted && <p className="notice" role="status">اگر واتساپ باز نشد، تنظیمات بازشدن پیوندهای خارجی را بررسی کنید. در هر صورت، اطلاعات اینجا ذخیره نشده است.</p>}
    <form className="request-form" onSubmit={onSubmit}>
      {isMembership ? <>
        <Field label="نام و نام خانوادگی" name="name" required placeholder="نام شما"/><Field label="شمارهٔ موبایل" name="phone" required type="tel" placeholder="۰۹۱۲…"/><SelectField label="نقش حرفه‌ای" name="role" required options={[["سازنده","سازنده"],["سرمایه‌گذار","سرمایه‌گذار"],["خریدار","خریدار"],["همکار حرفه‌ای","همکار حرفه‌ای"]]}/><Field label="مجموعه یا شرکت" name="organization" placeholder="اختیاری"/><Field label="استان" name="province" defaultValue="مازندران" required/><Field label="شهر" name="city"/><TextField label="تجربه و حوزهٔ فعالیت" name="experience" required placeholder="زمینهٔ تخصص و سابقهٔ کاری خود را بنویسید…"/>
      </> : isFeedback ? <>
        <SelectField label="موضوع بازخورد" name="area" options={[["home","صفحهٔ خانه"],["forms","فرم‌ها"],["opportunities","فرصت‌ها"],["membership","عضویت"],["mobile","نمایش موبایل"],["other","سایر"]]}/><SelectField label="امتیاز شما" name="rating" options={[["","بدون امتیاز"],["5","۵ از ۵"],["4","۴ از ۵"],["3","۳ از ۵"],["2","۲ از ۵"],["1","۱ از ۵"]]}/><TextField label="پیام شما" name="message" required placeholder="چه چیزی را بهتر کنیم؟"/><Field label="راه تماس (اختیاری)" name="contact" placeholder="ایمیل یا شمارهٔ تماس"/>
      </> : kind === "sale" ? <SaleFields /> : <>
        <Field label="نوع ملک" name="propertyType" placeholder="زمین، ویلا، آپارتمان…"/>
        <SelectField label="محدودهٔ مکانی" name="locationScope" options={isBuyOrPartnership ? [["","بدون انتخاب"],["شهر","شهر"],["استان","استان"],["سراسر ایران","سراسر کشور"]] : [["شهر","شهر"],["استان","استان"],["سراسر ایران","سراسر کشور"]]}/>
        <Field label="استان" name="province" defaultValue={isBuyOrPartnership ? undefined : "مازندران"}/>
        <Field label="شهر" name="city"/>
        <Field label="حداقل قیمت (تومان)" name="priceMin" inputMode="numeric" placeholder="اختیاری"/>
        <Field label="حداکثر قیمت (تومان)" name="priceMax" inputMode="numeric" placeholder="اختیاری"/>
        <Field label="حداقل متراژ (مترمربع)" name="areaMin" inputMode="decimal"/>
        <Field label="حداکثر متراژ (مترمربع)" name="areaMax" inputMode="decimal"/>
        <TextField label="شرح فرصت یا درخواست" name="description" required={!isBuyOrPartnership} placeholder="موقعیت، مشخصات، نیازها و جزئیات مهم…"/>
        <TextField label="شرایط معامله یا معاوضه" name="dealTerms" placeholder="اختیاری"/>
        <Field label="پیوند عکس یا ویدئو" name="mediaUrl" type="url" placeholder="https://…"/>
        <Field label="نام تماس" name="contactName" required/>
        <Field label="شمارهٔ تماس" name="contactPhone" required type="tel" placeholder="۰۹۱۲…"/>
        <SelectField label="مخاطب اصلی" name="audience" options={isBuyOrPartnership ? [["","بدون انتخاب"],["خریداران","خریداران"],["سازندگان","سازندگان"],["سرمایه‌گذاران","سرمایه‌گذاران"],["همکاران حرفه‌ای","همکاران حرفه‌ای"]] : [["خریداران","خریداران"],["سازندگان","سازندگان"],["سرمایه‌گذاران","سرمایه‌گذاران"],["همکاران حرفه‌ای","همکاران حرفه‌ای"]]}/>
        <SelectField label="میزان جزئیات در پیام واتساپ" name="privacyLevel" options={isBuyOrPartnership ? [["","بدون انتخاب"],["جزئیات کامل در پیام","جزئیات کامل در پیام"],["فقط اطلاعات اولیه؛ ادامه در تماس","فقط اطلاعات اولیه؛ ادامه در تماس"],["از ذکر اطلاعات حساس خودداری می‌کنم","از ذکر اطلاعات حساس خودداری می‌کنم"]] : [["جزئیات کامل در پیام","جزئیات کامل در پیام"],["فقط اطلاعات اولیه؛ ادامه در تماس","فقط اطلاعات اولیه؛ ادامه در تماس"],["از ذکر اطلاعات حساس خودداری می‌کنم","از ذکر اطلاعات حساس خودداری می‌کنم"]]}/>
      </>}
      <label className="consent"><input name="consent" type="checkbox" required={!isBuyOrPartnership}/><span>می‌دانم این فرم چیزی را ذخیره نمی‌کند؛ با ادامه، متن درخواست در واتساپ باز می‌شود و ارسال نهایی با من است.{isBuyOrPartnership ? " (اختیاری)" : ""}</span></label>
      <button className="button button-primary submit-button" type="submit">بازکردن واتساپ با متن پیام <span>↗</span></button>
      <p className="form-privacy">از واردکردن رمز، اطلاعات بانکی، مدارک هویتی یا جزئیات حساس خودداری کنید. فرم صرفاً متن را برای انتقال به واتساپ آماده می‌کند.</p>
    </form>
    </section></div></main>;
}

function SaleFields() {
  const [propertyType, setPropertyType] = useState("");
  const [totalArea, setTotalArea] = useState("");
  const [totalPrice, setTotalPrice] = useState("");
  const areaValue = parseLocalizedNumber(totalArea);
  const priceValue = parseLocalizedNumber(totalPrice);
  const pricePerMeter = areaValue > 0 && priceValue > 0
    ? new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(Math.round(priceValue / areaValue))
    : "";
  const isResidential = propertyType === "ویلایی" || propertyType === "آپارتمان";

  return <>
    <label className="field"><span>نوع ملک<i> *</i></span><select name="propertyType" required value={propertyType} onChange={(event) => setPropertyType(event.target.value)}>
      <option value="">انتخاب نوع ملک</option>
      <option value="ویلایی">ویلایی</option>
      <option value="آپارتمان">آپارتمان</option>
      <option value="مغازه تجاری">مغازه تجاری</option>
      <option value="واحد پزشکی">واحد پزشکی</option>
      <option value="زمین">زمین</option>
      <option value="مشارکت">مشارکت</option>
      <option value="کارخانه">کارخانه</option>
      <option value="کارگاه">کارگاه</option>
      <option value="سوله">سوله</option>
      <option value="سایر املاک">سایر املاک</option>
    </select></label>
    <label className="field"><span>متراژ کل (مترمربع)<i> *</i></span><input name="totalArea" inputMode="decimal" pattern="[0-9۰-۹٠-٩,٬٫. ]+" title="فقط عدد وارد کنید" required value={totalArea} onChange={(event) => setTotalArea(event.target.value)} placeholder="مثلاً ۲۵۰"/></label>
    <label className="field"><span>قیمت کل (تومان)<i> *</i></span><input name="totalPrice" inputMode="numeric" pattern="[0-9۰-۹٠-٩,٬٫. ]+" title="فقط عدد وارد کنید" required value={totalPrice} onChange={(event) => setTotalPrice(event.target.value)} placeholder="قیمت کل ملک"/></label>
    <label className="field"><span>قیمت هر مترمربع (محاسبهٔ خودکار)</span><input name="pricePerMeter" readOnly value={pricePerMeter} placeholder="قیمت کل ÷ متراژ کل"/></label>
    <Field label="سال ساخت" name="yearBuilt" inputMode="numeric" placeholder="مثلاً ۱۴۰۲"/>
    <SelectField label="محدودهٔ مکانی" name="locationScope" options={[["","بدون انتخاب"],["شهر","شهر"],["استان","استان"],["سراسر ایران","سراسر کشور"]]}/>
    <Field label="استان" name="province" placeholder="اختیاری"/>
    <Field label="شهر" name="city" placeholder="اختیاری"/>
    {isResidential && <>
      <Field label="تعداد خواب" name="bedrooms" inputMode="numeric" placeholder="اختیاری"/>
      <Field label="طبقهٔ چندم" name="floor" inputMode="numeric" placeholder="اختیاری"/>
      <SelectField label="آیا ملک پشت به نماست؟" name="facadePosition" options={[["","بدون انتخاب"],["بله","بله"],["خیر","خیر"]]}/>
      <Field label="تعداد واحد در کل" name="unitCount" inputMode="numeric" placeholder="اختیاری"/>
      <Field label="تعداد واحد در هر طبقه" name="unitsPerFloor" inputMode="numeric" placeholder="اختیاری"/>
    </>}
    {propertyType === "آپارتمان" && <Field label="نام آپارتمان" name="buildingName" placeholder="اختیاری"/>}
    <TextField label="نشانی" name="address" placeholder="نشانی ملک را وارد کنید…"/>
    <Field label="نام مالک" name="ownerName" required placeholder="نام مالک"/>
    <Field label="شماره تماس مالک" name="ownerPhone" required type="tel" placeholder="۰۹۱۲…"/>
    <TextField label="توضیحات تکمیلی ملک" name="description" placeholder="ویژگی‌ها یا نکته‌های مهم ملک (اختیاری)"/>
    <TextField label="شرایط معامله" name="dealTerms" placeholder="اختیاری"/>
    <Field label="پیوند عکس یا ویدئو" name="mediaUrl" type="url" placeholder="https://…"/>
    <SelectField label="مخاطب اصلی" name="audience" options={[["","بدون انتخاب"],["خریداران","خریداران"],["سازندگان","سازندگان"],["سرمایه‌گذاران","سرمایه‌گذاران"],["همکاران حرفه‌ای","همکاران حرفه‌ای"]]}/>
    <SelectField label="میزان جزئیات در پیام واتساپ" name="privacyLevel" options={[["","بدون انتخاب"],["جزئیات کامل در پیام","جزئیات کامل در پیام"],["فقط اطلاعات اولیه؛ ادامه در تماس","فقط اطلاعات اولیه؛ ادامه در تماس"],["از ذکر اطلاعات حساس خودداری می‌کنم","از ذکر اطلاعات حساس خودداری می‌کنم"]]}/>
  </>;
}

function parseLocalizedNumber(value: string): number {
  const asciiDigits = value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
  const normalized = asciiDigits.replace(/[٬،,\s]/g, "").replace(/٫/g, ".").replace(/[^\d.]/g, "");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function Field({ label, name, required, placeholder, type = "text", defaultValue, inputMode }: { label: string; name: string; required?: boolean; placeholder?: string; type?: string; defaultValue?: string; inputMode?: "text" | "numeric" | "decimal" }) {
  return <label className="field"><span>{label}{required && <i> *</i>}</span><input name={name} type={type} required={required} placeholder={placeholder} defaultValue={defaultValue} inputMode={inputMode} autoComplete="off"/></label>;
}
function TextField({ label, name, required, placeholder }: { label: string; name: string; required?: boolean; placeholder?: string }) {
  return <label className="field field-wide"><span>{label}{required && <i> *</i>}</span><textarea name={name} required={required} placeholder={placeholder} rows={4}/></label>;
}
function SelectField({ label, name, required, options }: { label: string; name: string; required?: boolean; options: [string, string][] }) {
  return <label className="field"><span>{label}{required && <i> *</i>}</span><select name={name} required={required}>{options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></label>;
}
