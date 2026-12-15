// Writes every page of the site. Usage: node _source/build.mjs   (no packages needed)
import {pages,lookup,PHONE,TEL,MAIL} from './content.mjs';
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'), BASE='https://www.otterguys.ca/';
const svc=[['hot-water-tanks','Hot Water Tank Repair'],['hot-water-tank-replacement','Hot Water Tank Replacement'],['tankless-water-heaters','Tankless Water Heaters'],['boilers','Boilers and In-Floor Heating'],['water-treatment','Water Treatment'],['plumbing','General Plumbing'],['garage-heaters','Garage Unit Heaters'],['furnaces','Furnace Maintenance']];
const link=([s,t])=>`<a href="${s}.html">${t}</a>`;
export const header=`<a class="skip" href="#main">Skip to Content</a><header class="top"><div class="wrap"><a class="logo" href="index.html"><img src="assets/logo_horizontal.webp" width="520" height="135" alt="The Otter Guys Plumbing &amp; Heating"></a>
<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav"><div class="drop"><a href="services.html">Services</a><button aria-label="Show services" aria-expanded="false"><svg viewBox="0 0 12 8" width="12" height="8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><div>${svc.map(link).join('')}</div></div><a href="about.html">About</a><a href="service-areas.html">Service Areas</a><a href="blog.html">Blog</a><a href="contact.html">Contact</a></nav>
<a class="tel tel-i" href="${TEL}">${PHONE}</a><a class="btn btn-main go" href="contact.html">Request Service</a></div></header>`;
export const footer=`<footer class="foot"><div class="wrap"><div><img src="assets/logo_stacked.webp" width="360" height="289" alt="The Otter Guys Plumbing &amp; Heating"></div>
<div><h2>Services</h2>${svc.map(link).join('')}</div><div><h2>Company</h2><a href="about.html">About</a><a href="service-areas.html">Service Areas</a><a href="blog.html">Blog</a><a href="contact.html">Request Service</a><a href="https://www.facebook.com/profile.php?id=61555512692501">Facebook</a><a href="https://www.instagram.com/theotterguys/">Instagram</a><a href="https://www.linkedin.com/in/cody-grinder-7172282a4/">LinkedIn</a></div>
<div><h2>Get in Touch</h2><a href="${TEL}"><b>${PHONE}</b></a><a href="mailto:${MAIL}">${MAIL}</a><p>Red Deer, Sylvan Lake, Penhold, Blackfalds and Lacombe</p></div>
<p class="fine">© 2026 The Otter Guys Plumbing &amp; Heating Ltd. Licensed and insured.</p></div></footer><div class="callbar"><a href="${TEL}">Call ${PHONE}</a><a href="contact.html">Request Service</a></div>`;
const biz={'@context':'https://schema.org','@type':'Plumber',name:'The Otter Guys Plumbing & Heating Ltd.',telephone:'+1-403-872-6378',email:MAIL,url:BASE,openingHours:'Mo-Fr 08:00-17:00',address:{'@type':'PostalAddress',streetAddress:'77 Pamely Ave',addressLocality:'Red Deer',addressRegion:'AB',postalCode:'T4P 1L2',addressCountry:'CA'},areaServed:['Red Deer','Sylvan Lake','Penhold','Blackfalds','Lacombe'],slogan:'No One Knows Water Quite Like an Otter',sameAs:['https://www.facebook.com/profile.php?id=61555512692501','https://www.instagram.com/theotterguys/'],founder:{'@type':'Person',name:'Cody Grinder',sameAs:'https://www.linkedin.com/in/cody-grinder-7172282a4/'}};
export const fonts=`<link rel="preload" href="assets/manrope.woff2" as="font" type="font/woff2" crossorigin>`;
const esc=s=>s.replace(/&(?!\w+;)/g,'&amp;').replace(/"/g,'&quot;');
for(const [slug,p] of Object.entries(pages)){
 const url=BASE+(slug==='index'?'':slug+'.html');
 const nav=header.replaceAll(`href="${slug}.html"`,`href="${slug}.html" aria-current="page"`);
 fs.writeFileSync(path.join(root,slug+'.html'),`<!DOCTYPE html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>${p.desc?`<meta name="description" content="${esc(p.desc)}">`:''}
${p.noindex?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">`}
${fonts}<link rel="stylesheet" href="styles.css"><link rel="icon" href="favicon.ico" sizes="32x32"><link rel="icon" type="image/png" sizes="192x192" href="assets/favicon.png"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png"><meta name="theme-color" content="#722C85">
<meta property="og:type" content="website"><meta property="og:site_name" content="The Otter Guys Plumbing &amp; Heating"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}assets/share.jpg"><meta name="twitter:card" content="summary_large_image">${slug==='index'?`<script type="application/ld+json">${JSON.stringify(biz)}</script>`:''}</head>
<body>${nav}
<main id="main">${p.html()}</main>
${footer}<script src="brands.js"></script><script src="app.js"></script></body></html>
`);}
fs.writeFileSync(path.join(root,'brands.js'),'// Written by _source/build.mjs. Edit _source/content.mjs instead.\nconst BRANDS='+JSON.stringify(lookup)+';\n');
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.entries(pages).filter(([,p])=>!p.noindex).map(([s])=>`<url><loc>${BASE}${s==='index'?'':s+'.html'}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
