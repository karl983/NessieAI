import {readFile,writeFile,mkdir} from "node:fs/promises";
const template=await readFile("dist/index.html","utf8");
const source=await readFile("src/data/seoPages.js","utf8");
const {seoPages}=await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const links='<nav aria-label="Travel guides">'+Object.entries(seoPages).map(([slug,p])=>'<p><a href="/'+esc(slug)+'">'+esc(p.title)+'</a></p>').join("")+'</nav>';
const home={metaTitle:"Nessie AI | Inverness, Loch Ness & Scottish Highlands Travel Guide",description:"Plan your visit to Inverness, Loch Ness, the Isle of Skye and the Scottish Highlands. Discover restaurants, castles, whisky, NC500 routes, transport and local recommendations with Nessie AI.",h1:"Meet Nessie. Explore the Scottish Highlands.",intro:"Plan the perfect trip to Inverness, Loch Ness, Isle of Skye and the NC500 with Nessie — your free AI travel guide for the Scottish Highlands. Get honest local tips, restaurant recommendations, hidden gems, day trip routes, live weather and transport advice.",sections:[],faqs:[]};
for(const [slug,p] of Object.entries({"":home,...seoPages})){
 const url="https://nessieai.co.uk/"+slug;
 const body='<main><h1>'+esc(p.h1)+'</h1><p>'+esc(p.intro)+'</p>'+p.sections.map(([h,t])=>'<section><h2>'+esc(h)+'</h2><p>'+esc(t)+'</p></section>').join("")+p.faqs.map(([q,a])=>'<section><h2>'+esc(q)+'</h2><p>'+esc(a)+'</p></section>').join("")+links+'</main>';
 let html=template.replace(/<title>[^<]*<\/title>/i,()=>'<title>'+esc(p.metaTitle)+'</title>').replace(/<meta name="description"[^>]*>/gi,"").replace("</head>",()=>'<meta name="description" content="'+esc(p.description)+'"></head>').replace(/<link rel="canonical"[^>]*>/i,()=>'<link rel="canonical" href="'+url+'">').replace(/<meta property="og:title"[^>]*>/i,()=>'<meta property="og:title" content="'+esc(p.metaTitle)+'">').replace(/<meta property="og:description"[^>]*>/i,()=>'<meta property="og:description" content="'+esc(p.description)+'">').replace(/<meta property="og:url"[^>]*>/i,()=>'<meta property="og:url" content="'+url+'">').replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>');
 if(slug){await mkdir("dist/"+slug,{recursive:true});await writeFile("dist/"+slug+"/index.html",html);}else await writeFile("dist/index.html",html);
}
