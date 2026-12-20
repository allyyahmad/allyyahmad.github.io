'use strict';
const projects = {
 enterprise: {
  type:'Professional work · Jun 2026 — Present', title:'Enterprise AI Member Discovery', lead:'A mobile networking platform that turns natural-language intent into evidence-backed member recommendations. Client identity is intentionally withheld.',
  problem:'Help members find relevant connections through natural language, while respecting profile privacy, maintaining predictable APIs and avoiding unsupported recommendations.',
  contributions:['Built two NestJS services from empty repositories: the app-facing REST BFF and private GraphQL API, plus the intelligence layer. Delivered 46 app-facing API operations.','Translated queries into facets and bounded, parameterized Cypher; ranked candidates using graph evidence and implemented conversational refinement.','Implemented Redis caching, PostgreSQL-backed state, pagination, idempotency, deadline-based fallbacks and cross-service contract testing.','Proposed model-first structured query interpretation. Implemented optional Amazon Bedrock narration with validation and deterministic fallback, behind an inactive feature flag.','Implemented Okta OAuth 2.0/JWT authentication, consent-aware retrieval and profile privacy; collaborated on CI/CD, QA and deployment.'],
  impact:'264 ms median and 1.1 s p95 server-side search latency measured in TEST across a graph of 37,700 members, 1M+ nodes and 8M+ relationships.',
  note:'Measurements describe the documented test environment, not production traffic. No confidential source code or client names are included.',
  stack:['NestJS','TypeScript','REST','GraphQL','Neo4j','Cypher','Redis','PostgreSQL','AWS','Okta','Amazon Bedrock','CI/CD']
 },
 dare: {
  type:'Professional work · Full-stack AI engineering',title:'DARE — Generative AI Research & Education',lead:'A multi-model research and education platform supporting document-grounded AI, visual workflows and tool-enabled agents.',
  problem:'Enable researchers and educators to use multiple language models and reusable workflows for knowledge-rich tasks without tying the platform to a single provider.',
  contributions:['Extended provider/model calling across OpenAI, Anthropic, Google Gemini and open-weight models via LiteLLM and Ollama, including structured outputs, asynchronous streaming and iterative tool calling.','Integrated Hermes Agent with project-specific configuration, session management and MCP tool execution. Extended graph-based workflows, routing and execution.','Enhanced document ingestion and RAG flows, connecting Django REST and React/TypeScript functionality with real-time response and tool activity via Socket.IO.','Contributed to authentication and token-based billing in a platform with RBAC, resource-level permissions and scoped model/tool access.'],
  impact:'Contributed across the full stack to a research and education platform used at Carnegie Mellon University and Georgia Tech.',
  note:'Extended an existing team platform; the public workflow screenshot illustrates the product, not sole authorship.',
  stack:['Django','React','TypeScript','Hermes Agent','MCP','LiteLLM','Ollama','RAG','Socket.IO','LLM APIs'],
  links:[['Backend repository','https://github.com/cmudco/dare-backend'],['Frontend repository','https://github.com/cmudco/dare-frontend']]
 },
 socratic: {
  type:'Professional work · Full-stack AI engineering',title:'Socratic Bots — AI Tutoring & Voice Assessment',lead:'Conversational tutoring and oral examinations with live voice interactions, integrated with DARE’s existing platform.',
  problem:'Make assessment interactive and conversational by supporting real-time audio and contextual AI responses alongside shared document retrieval.',
  contributions:['Extended Django and React tutoring and assessment flows, integrating shared LLM and document-retrieval services.','Worked on ElevenLabs and Mistral voice-agent integration, particularly Mistral configuration.','Integrated Pipecat/WebRTC real-time audio streaming for interactive oral assessments.'],
  impact:'Extended an existing education platform with real-time conversational AI and voice assessment functionality.',
  stack:['Django','React','Mistral','ElevenLabs','Pipecat','WebRTC','LLMs','RAG'],
  links:[['Backend repository','https://github.com/cmudco/socraticbots-backend'],['Frontend repository','https://github.com/cmudco/socraticbots-frontend']]
 },
 nigraan: {
  type:'Final year project · 2026 · Team project',title:'Nigraan — Edge AI Incident Detection & Response',lead:'A local-first video monitoring platform designed to support human-verified incident detection, dispatch and mobile response.',
  problem:'Turn resource-constrained computer vision inference into a dependable end-to-end incident workflow, with human verification, evidence protection and mobile operation.',
  contributions:['Co-developed the CPU-based vision cascade using OpenCV, YOLOv8n, EfficientNet-B0 and VideoMAE with asynchronous ONNX Runtime inference, temporal aggregation and event evaluation.','Implemented durable detection ingestion using Redis Streams and FastAPI/PostgreSQL state transitions, idempotency, Celery escalation and real-time Socket.IO updates.','Built React/TypeScript dashboards and a bilingual React Native/Expo guard app with offline action replay; contributed to role-based access, MinIO evidence storage, face blurring and audit trails.','Built a database-grounded assistant for natural-language queries, incident narration and shift briefings using allowlisted SQL, SELECT-only access and optional local inference with deterministic fallback.','Contributed to Docker Compose, CI/CD and contract/end-to-end tests.'],
  impact:'Project INT8 export benchmark: 23% lower CPU inference time per window compared with FP32.',
  note:'Benchmark reflects the project’s test configuration, not general model performance. Screenshots illustrate the project interface.',
  stack:['OpenCV','YOLOv8','EfficientNet-B0','VideoMAE','ONNX Runtime','FastAPI','Redis Streams','PostgreSQL','React','React Native','Celery','Docker'],
  links:[['View GitHub repository','https://github.com/allyyahmad/nigraan']]
 },
 contract: {
  type:'Internship · Dec 2025 — Feb 2026',title:'ContractGuard — AI Contract Analyzer',lead:'An AI-assisted contract review application for understanding clauses, risks and negotiation alternatives.',
  problem:'Make complex contract language more accessible through structured AI analysis and contextual follow-up questions.',
  contributions:['Developed a FastAPI backend and React frontend for contract review.','Integrated LangChain and GPT-4o for clause-level risk assessment, negotiation alternatives and contextual follow-up chat.'],
  impact:'Delivered an end-to-end AI-enabled application during my internship.',
  note:'Designed as an analysis assistant, not a substitute for professional legal advice.',
  stack:['FastAPI','Python','React','LangChain','GPT-4o']
 },
 commerce: {
  type:'Internship · Dec 2025 — Feb 2026',title:'AI-assisted E-commerce',lead:'A full-stack storefront and administration dashboard, with AI assistant functionality in a separate implementation.',
  problem:'Build core commerce workflows and explore AI-assisted shopping experiences.',
  contributions:['Built product, cart, order and administration workflows in the MERN stack.','Implemented JWT authentication and Stripe checkout.','Integrated an AI assistant in a separate version, not the current public repository.'],
  stack:['MongoDB','Express','React','Node.js','JWT','Stripe'],
  links:[['Public MERN repository','https://github.com/allyyahmad/ecommerce-mern']]
 }
};
const dialog = document.getElementById('case-dialog');
const content = document.getElementById('case-content');
let lastTrigger = null;
const el=(tag,cls,text)=>{const e=document.createElement(tag); if(cls)e.className=cls;if(text)e.textContent=text;return e;};
function section(title, child){const s=el('section','case-section');s.append(el('h3','',title),child);return s;}
function showCase(key, trigger){
 const p=projects[key];if(!p)return;
 lastTrigger=trigger;content.replaceChildren();
 content.append(el('p','case-subtitle',p.type),el('h2','case-title',p.title),el('p','case-lead',p.lead));content.querySelector('h2').id='case-title';
 content.append(section('The problem',el('p','',p.problem)));
 const list=el('ul');p.contributions.forEach(t=>list.append(el('li','',t)));content.append(section('My contribution',list));
 if(p.impact){const block=el('div','case-impact');block.append(el('strong','','Documented outcome'),el('div','',p.impact));content.append(block);}
 const tags=el('div','tags');p.stack.forEach(t=>tags.append(el('span','',t)));content.append(section('Technical stack',tags));
 if(p.note)content.append(el('p','case-note',p.note));
 if(p.links){const links=el('div','case-buttons');p.links.forEach(([label,url])=>{let a=el('a','button secondary',label);a.href=url;a.target='_blank';a.rel='noopener';links.append(a)});content.append(links);}
 dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';dialog.querySelector('.close-dialog').focus();
}
document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>showCase(btn.dataset.project,btn)));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';lastTrigger?.focus();});
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 document.querySelectorAll('[data-categories]').forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&!card.dataset.categories.split(' ').includes(btn.dataset.filter);});
}));
const wave=document.querySelector('.waveform');for(let i=0;i<49;i++){const bar=el('span');const height=10+Math.round(63*Math.abs(Math.sin(i*0.41)*Math.cos(i*0.15)) + 13*Math.abs(Math.cos(i*0.88)));bar.style.setProperty('--bar',height+'px');bar.style.setProperty('--delay',(-i*0.065)+'s');wave.append(bar);}
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('nav-menu');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))closeMenu();});
const navLinks=[...nav.querySelectorAll('a')];if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}}),{rootMargin:'-20% 0px -60% 0px'});navLinks.forEach(a=>observer.observe(document.querySelector(a.hash)));}
document.querySelector('.copy-button').addEventListener('click',async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText('ahm.ali0439@gmail.com');status.textContent='Email copied.';}catch{status.textContent='Select and copy the email address.';}});
