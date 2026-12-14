import { Metrics, usePageMotion } from './Motion'
import { useState, useEffect } from 'react'
import { services } from './services'
import { offers, projects, articles, jobs, social, benefits, steps } from './content'
import logo from './assets/logo.jpg'
import team from './assets/team.webp'
import hero from './assets/hero.webp'

function Header({page}) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    function closeMenu(event) {
      if (event.key === 'Escape' || event.target.closest?.('a')) setOpen(false)
    }
    document.addEventListener('keydown', closeMenu)
    document.addEventListener('click', closeMenu)
    return () => {
      document.removeEventListener('keydown', closeMenu)
      document.removeEventListener('click', closeMenu)
    }
  }, [open])

  return (
    <header className="wrap">
      <a className="logo" href="#home"><img src={logo} alt="PMK Nexa Solutions" /></a>
      <nav id="links" className={open ? 'open' : ''}>
        {Object.entries(routes).map(([key, label]) =>
          <a key={key} href={'#'+key} aria-current={page === key ? 'page' : undefined}>{label}</a>
        )}
      </nav>
      <a className="btn" href="#contact">Let's Talk</a>
      <button aria-controls="links" aria-expanded={open} aria-label="Menu"
        onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="copy">
        <svg className="curve" viewBox="0 0 160 70" fill="#75ce44" aria-hidden="true">
          <path d="M159 65Q96 -27 19 34L12 21 1 53 38 48 26 41Q91 -13 159 65M158 57Q107 -13 40 14Q110 -5 158 57"/>
        </svg>
        <h1>Grow Your<br />Business With <em>PMK</em>
          <br />
          <span>Nexa Solutions<svg viewBox="0 0 380 34" preserveAspectRatio="none" aria-hidden="true">
              <path d="M10 8Q-25 32 154 27T365 4M18 12Q-14 34 125 31" pathLength="1" stroke="#74d044" fill="none" strokeWidth="3"/>
            </svg>
          </span>
        </h1>
        <p>Find a vendor, launch a product or run an event. PMK connects you with the right people and coordinates the work from start to finish.</p>
        <div className="actions">
          <a className="btn" href="#services">Explore services</a>
          <a href="#about">
            <i aria-hidden="true">→</i> About us</a>
        </div>
      </div>
      <img className="art" src={hero} alt="Two business partners shaking hands" />
    </section>
  )
}

const routes = {home:'Home',about:'About',services:'Services',work:'Our Work',careers:'Careers',journal:'Journal'}
const projectIndex = [2,3,4,1,0]
const unique = list => ['All', ...new Set(list)]

function Intro({label,title,children,scene,heading:Heading='h1'}) {
  return <section className="intro wrap">
    <div><div className="label">{label}</div><Heading>{title}</Heading>{children}</div>
    {scene==='team' ? <img className="teamPic" src={team} alt="Two colleagues planning a project"/> :
      <div aria-hidden="true" className={'scene s'+scene}/>}
  </section>
}

function Icon({index}) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={services[index].path} /></svg>
}

function Home() {
  return <>
    <Hero/>
    <div className="strip wrap">{services.map((item,i)=>
      <a key={item.label} href={'#services/'+offers[i].id}><Icon index={i}/>{item.label}</a>)}
    </div>
    <section className="wrap services">
      <div className="label">Our services</div><h2>What would you like to do?</h2>
      <div className="cards">{services.map((item,i)=>
        <a key={offers[i].id} href={'#services/'+offers[i].id}><Icon index={i}/><strong>{item.card || offers[i].title}</strong>{offers[i].shortDescription}</a>)}
        <a className="planCard" href="#planner"><strong>Plan your project</strong>Combine services, choose a timeline and estimate coordination time.<span>Build a brief →</span></a>
      </div>
    </section>
    <div className="white"><Intro heading="h2" scene="team" label="About PMK Nexa" title={<>Your growth.<br/><em>Our network.</em></>}>
      <p>Our network brings businesses, professionals and vendors together. One team coordinates your suppliers, specialists and deadlines. Based in Visakhapatnam and Rajam, we work with businesses and professionals across India.</p>
      <a className="btn" href="#about">Meet PMK</a>
    </Intro></div>
    <Metrics/>
    <section className="wrap space"><div className="label">Selected work</div><h2>From the stage to the cloud</h2>
      <Projects compact/><a className="more" href="#work">See all projects →</a>
    </section>
    <Process/>
    <div className="tint"><Intro heading="h2" scene={2} label="Careers" title="Build your career with PMK.">
      <p>Explore internships and full-time roles in technology, events, marketing and business development.</p><a className="btn" href="#careers">Browse roles</a>
    </Intro></div>
  </>
}

function Process(){
  return <section className="wrap space"><div className="label">Our process</div><h2>How we work</h2>
    <div className="path">{steps.map(s=><div key={s.title}><h3>{s.title}</h3><p>{s.description}</p></div>)}</div>
  </section>
}

function About(){
  return <>
    <Intro scene="team" label="About us" title={<>One network.<br/><em>Five capabilities.</em></>}>
      <p>PMK Nexa Solutions Private Limited connects businesses with regional specialists across India. We coordinate business development, vendor sourcing, events, technology and marketing under one project lead.</p>
      <a className="btn" href="#work">Explore our work</a>
    </Intro>
    <Metrics/>
    <section className="wrap space split"><div>{import.meta.env.VITE_FOUNDER && <img src={import.meta.env.VITE_FOUNDER} alt="Prasanna Korikana" className="founderPhoto"/>}<div className="label">Leadership</div><h2>Prasanna Korikana</h2><strong>Founder & CEO</strong><p>Entrepreneur and operations strategist Prasanna Korikana leads PMK’s work in business development, vendor partnerships, events, technology and digital marketing.</p><a href="#contact/Leadership" className="more">Contact the founder’s office →</a></div>
      
      <div className="panel"><div className="label">Company profile</div><h3>PMK Nexa Solutions Private Limited</h3><p>Incorporated on 20 April 2026 in Srikakulam district, Andhra Pradesh, India.</p><p>Our teams check supplier credentials, set out responsibilities in service-level agreements and track milestones with a single project contact.</p></div>
    </section>
    <section className="wrap"><div className="label">Why PMK</div><h2>What you can expect</h2>
      {benefits.map(b=><details key={b.title}><summary>{b.title}</summary><p>{b.description}</p></details>)}
    </section>
    <Process/>
    <section className="wrap space"><div className="label">Our ecosystem</div><h2>Technology and business networks</h2>
      <div className="networks">{[
        ['AWS Partner Network','Cloud infrastructure'],['Google Cloud','Enterprise AI and scaling'],
        ['Microsoft for Startups','Startup support'],['Razorpay Connect','Payments'],
        ['Zoho Enterprise','Business software'],['HubSpot','Marketing automation'],
        ['Tata Tele Business','Telecommunications'],['InfoEdge','Recruitment']
      ].map(([name,area])=><div key={name}><strong>{name}</strong><small>{area}</small></div>)}</div>
    </section>
  </>
}

function Services({id}){
  const i=Math.max(0,offers.findIndex(s=>s.id===id))
  const service=offers[i]
  return <>
    <Intro label="Services" title={<>One brief.<br/><em>The right team.</em></>} scene={0}>
      <p>Get support for a single task or bring several teams together. Choose a service below to explore what’s included.</p>
      <a href="#planner" className="btn">Plan a project</a>
    </Intro>
    <section className="wrap catalogue">
      <aside>{offers.map((s,n)=><a key={s.id} aria-current={i===n?'true':undefined} href={'#services/'+s.id}><Icon index={n}/>{services[n].label}</a>)}</aside>
      <div key={service.id} className="scope"><div className="label">Service overview</div><h2>{service.title}</h2><p>{service.description}</p>
        <ul>{service.capabilities.map(c=><li key={c}>{c}</li>)}</ul>
        <a className="btn" href={'#contact/'+service.id}>Discuss this service</a></div>
    </section>
    <section className="wrap space"><div className="label">Vendor network</div><h2>Become a service partner</h2>
      <p className="wide">We work with specialists in aerial surveys, construction, rooftop solar, interiors, printing, photography, broadcasting and cloud technology.</p>
      {offers[1].onboardingSteps.map(s=><details key={s.step}><summary>{s.title}</summary><p>{s.desc}</p></details>)}
      <p className="wide">If you have no conversions in six months, ask about six additional months of free leads. Confirm eligibility, fees and commission terms with PMK before registering.</p><a href="#contact/Partner" className="btn">Introduce your business</a>
    </section>
  </>
}

const benchmarks = ['25–35% less sourcing time','15–20% lower procurement costs','100% SLA target','2.5× development speed','140%+ lead growth']

function Planner(){
  const [chosen,choose]=useState([2,3])
  const [size,setSize]=useState('20–100 people')
  const [months,setMonths]=useState(3)
  const [hours,setHours]=useState(0)
  const [percent,setPercent]=useState(35)
  const total=Math.round(hours*months*percent/100)
  const brief=chosen.map(i=>offers[i].title).join(', ')+' · '+size+' · '+months+ (months===1?' month':' months')
  return <section className="wrap space split">
    <div><div className="label">Project planner</div><h1>Shape your <em>brief.</em></h1>
      <p>Select the teams you need and estimate how much time you could save by coordinating them together.</p>
      {offers.map((s,i)=><label key={s.id} className="check"><input type="checkbox" checked={chosen.includes(i)} onChange={()=>choose(chosen.includes(i)?chosen.filter(n=>n!==i):[...chosen,i])}/>{s.title}</label>)}
      <details className="benchmarks">
        <summary>Service benchmarks</summary>
        <small>PMK’s indicative targets vary by project. They are separate from the estimate you enter here.</small>
        <ul>{benchmarks.map((text,i)=><li key={text}><strong>{services[i].label}</strong> · {text}</li>)}</ul>
      </details>
    </div>
    <div className="panel fields">
      <label>Company size<select value={size} onChange={e=>setSize(e.target.value)}>{['Under 20 people','20–100 people','Over 100 people'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Duration<select value={months} onChange={e=>setMonths(+e.target.value)}>{[1,3,12].map(n=><option key={n} value={n}>{n} {n===1?'month':'months'}</option>)}</select></label>
      <label>Monthly coordination hours across selected teams<input type="number" min="0" value={hours||''} placeholder="Enter your estimate" onChange={e=>setHours(Math.max(0,+e.target.value))}/></label>
      <label>Assumed reduction · {percent}%<input type="range" min="0" max="100" value={percent} onChange={e=>setPercent(+e.target.value)}/></label>
      <strong>{chosen.length?chosen.length+' services · '+total+' hours saved over the project':'Choose at least one service'}</strong>
      <small>Illustrative estimate based on your assumptions. Actual savings vary.</small>
      {chosen.length>0 && <a className="btn" href={'#contact/Proposal/'+encodeURIComponent(brief)}>Request a proposal</a>}
    </div>
  </section>
}

function Filters({values,active,change}) {
  return <div className="filters">{unique(values).map(x=>
    <button type="button" key={x} aria-pressed={active===x} onClick={()=>change(x)}>{x}</button>)}</div>
}

function Projects({compact=false}){
  const [category,filter]=useState('All')
  const list=compact?projects.slice(0,2):projects.filter(p=>category==='All'||p.category===category)
  return <>
    {!compact && <Filters values={projects.map(p=>p.category)} active={category} change={filter}/>}
    <div className="grid">{list.map(p=><article className="project" key={p.id}>
      <Icon index={projectIndex[projects.indexOf(p)]}/><small>{p.category}</small><h3>{p.name}</h3>
      <strong>{p.client} · {p.year}</strong><p>{p.description}</p><b>{p.metrics}</b>
      <details><summary>Project scope</summary><ul>{p.deliverables.map(d=><li key={d}>{d}</li>)}</ul></details>
    </article>)}</div>
  </>
}

function Work(){
  return <>
    <Intro label="Our work" title={<>Behind the <em>results.</em></>} scene={1}>
      <p>From coordinating a summit for 2,500 attendees to building a supplier platform, explore what our teams delivered and how the work was measured.</p><a href="#planner" className="btn">Plan your project</a>
    </Intro>
    <section className="wrap space"><h2>Projects and outcomes</h2><Projects/></section>
    <Process/>
  </>
}

function Library({careers=false}){
  const [filter,setFilter]=useState('All')
  const [track,setTrack]=useState('All')
  const [query,search]=useState('')
  const items=careers?jobs:articles
  const field=careers?'programType':'category'
  const results=items.filter(x=>(track==='All'||x.track===track) && (filter==='All'||filter===x[field]) &&
    [x.title,x.location,x.skills,x.tags,x.track,x.excerpt,x[field]].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    {careers?<Intro label="Careers" title={<>Find your <em>next role.</em></>} scene={2}>
      <p>Work on client projects across web, mobile, events, marketing and vendor partnerships. Compare full-time positions and internships below.</p>
      <a className="btn" href="#apply/general">Share your résumé</a>
    </Intro>:<Intro label="The Nexa Journal" title={<>Ideas from <em>the field.</em></>} scene={0}>
      <p>Practical notes from our teams on finding suppliers, running events and building digital products.</p><a className="btn" href={'#article/'+articles[0].slug}>Read the featured story</a>
    </Intro>}
    <section className="wrap space">
      <h2>{careers?'Opportunities':'Articles'}</h2>
      <div className="searchRow"><input className="search" type="search" aria-label="Search" placeholder={careers?'Search by role, skill or location':'Search articles'} value={query} onChange={e=>search(e.target.value)}/>
        {careers && <select aria-label="Career track" value={track} onChange={e=>setTrack(e.target.value)}>
          {unique(jobs.map(job=>job.track)).map(t=><option key={t} value={t}>{t==='All'?'All career tracks':t}</option>)}
        </select>}
      </div>
      <Filters values={items.map(x=>x[field])} active={filter} change={setFilter}/>
      {!results.length && <p>No matches. <button className="reset" onClick={()=>{setTrack('All');setFilter('All');search('')}}>Clear filters</button></p>}
      {careers?results.map(job=><details className="job" key={job.id}>
        <summary><span><small>{job.programType} · {job.location}</small>{job.title}</span></summary>
        <strong>{job.experience} · {job.stipendOrSalary}</strong>
        <p>{job.description}</p><p>{job.skills.join(' · ')}</p>
        <a className="btn" href={'#apply/'+job.id}>Apply for this role</a>
      </details>):<div className="grid">{results.map(a=><a key={a.slug} className="project" href={'#article/'+a.slug}>
        <small>{a.category} · {a.readTime}</small><h3>{a.title}</h3><p>{a.excerpt}</p><b>Read article →</b>
      </a>)}</div>}
      {!careers && <a className="more" href="mailto:pmknexasolutions@gmail.com?subject=Subscribe%20to%20the%20Nexa%20Journal">Request journal updates by email →</a>}
    </section>
  </>
}

function Story({id}){
  const a=articles.find(entry=>entry.slug===id)
  if(!a)return <Library/>
  return <article className="wrap story space"><a className="more" href="#journal">← All articles</a>
    <div className="label">{a.category}</div><h1>{a.title}</h1>
    <p>{a.author} · {a.authorRole}<br/>{a.date} · {a.readTime}</p>
    <div className="tags">{a.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    {a.content.split('\n').filter(Boolean).map((line,i)=>line.startsWith('### ')?<h2 key={i}>{line.slice(4)}</h2>:<p key={i}>{line.replaceAll('**','')}</p>)}
    <h2>Related reading</h2>
    {articles.filter(post=>post!==a).sort((x,y)=>Number(y.category===a.category)-Number(x.category===a.category)).slice(0,2).map(post=>
      <a key={post.slug} className="related" href={'#article/'+post.slug}>{post.title} →</a>)}
    <a className="more" href="#journal">All journal articles →</a>
  </article>
}

function Contact({apply,id,brief}){
  const role=jobs.find(j=>j.id===id)?.title || 'General application'
  function compose(e){
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const subject=apply?'Application · '+role:'Enquiry · '+data.get('Topic')
    const body=[...data].map(([key,value])=>key+' — '+value).join('\n')
    window.location.href='mailto:pmknexasolutions@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  }
  return <section className="wrap split space contact">
    <div>
      <div className="label">{apply?'Careers':'Contact us'}</div>
      <h1>{apply?role:<>Tell us what <em>you need.</em></>}</h1>
      <div className={'scene '+(apply?'s2':'s3')}/>
      {apply?<a href="#careers" className="more">← View all roles</a>:<>
        <a className="more" href="tel:+918688007523">+91 86880 07523</a> · <a href={social.whatsapp}>WhatsApp</a>
        <p><a href="mailto:info@pmknexasolutions.com">info@pmknexasolutions.com</a><br/><a href="mailto:pmknexasolutions@gmail.com">pmknexasolutions@gmail.com</a></p>
        <p>Include your timeline, project size and expected deliverables. Our team aims to respond within 24 hours.</p>
        <strong>Office hours</strong><p>Monday to Saturday, 9 am to 7 pm IST</p><strong>Head office</strong><p>Madhurawada, Visakhapatnam, Andhra Pradesh, India</p>
        <strong>Branch office</strong><p>Krishna Complex, first floor, Palakonda Road, Rajam, Srikakulam district, Andhra Pradesh 532127</p>
      </>}
    </div>
    <form className="panel fields" onSubmit={compose}>
      <h3>{apply?'Your application':'Project enquiry'}</h3>
      <label>Full name<input name="Name" autoComplete="name" required/></label>
      {!apply && <label>Company<input name="Company" autoComplete="organization" required/></label>}
      <label>Email<input name="Email" type="email" autoComplete="email" required/></label>
      <label>Phone<input name="Phone" type="tel" autoComplete="tel" pattern=".{7,20}" required/></label>
      {apply?<><label>Experience<input name="Experience" required/></label>
        <label>Résumé or portfolio link (optional)<input type="url" name="Portfolio" placeholder="https://"/></label></>:
        <label>Topic<select name="Topic" defaultValue={offers.find(o=>o.id===id)?.title||id||'General enquiry'}>
          {['General enquiry',...offers.map(o=>o.title),'Partner','Leadership','Proposal'].map(x=><option key={x}>{x}</option>)}
        </select></label>}
      <label>{apply?'Tell us about yourself':'Your requirements'}<textarea name="Message" rows="5" defaultValue={brief} maxLength="1000" required/></label>
      <small>Review and send the draft in your email app.{apply?' Attach your résumé before sending.':''} You can also write to pmknexasolutions@gmail.com.</small>
      <button className="btn">Open email draft</button>
    </form>
  </section>
}

function Footer(){
  return <footer><div className="wrap">
    <div><div className="label">PMK Nexa Solutions</div><h2>Your growth.<br/>Our network.</h2><a href="#contact">Start a conversation →</a></div>
    <div>{Object.entries(routes).map(([key,label])=><a key={key} href={'#'+key}>{label}</a>)}</div>
    <div>{Object.entries(social).map(([name,url])=><a key={url} href={url}>{{twitter:'X',linkedin:'LinkedIn',youtube:'YouTube',instagram:'Instagram',whatsapp:'WhatsApp'}[name]}</a>)}<a href="#planner">Project planner</a></div>
  </div><div className="wrap legal">© 2026 PMK Nexa Solutions Private Limited <a href="#contact">Contact us</a></div></footer>
}

export default function App(){
  const [hash,setHash]=useState(location.hash)
  usePageMotion(hash)
  useEffect(()=>{
    const sync=()=>setHash(location.hash)
    window.addEventListener('hashchange',sync)
    return ()=>window.removeEventListener('hashchange',sync)
  },[])
  const [route,id,brief]=hash.slice(1).split('/')
  const page=({solutions:'work','our-work':'work',impact:'about',opportunities:'careers',blogs:'journal','how-we-work':'work'})[route]||route
  const current=({article:'journal',apply:'careers',planner:'services'})[page]||page||'home'
  useEffect(()=>{
    document.title=(routes[current]||'Contact')+' | PMK Nexa Solutions'
    const target=page==='services'&&id?document.querySelector('.catalogue'):null
    window.scrollTo({top:target?target.offsetTop-20:0,behavior:'instant'})
  },[hash])
  const pages={home:<Home/>,about:<About/>,services:<Services id={id}/>,work:<Work/>,careers:<Library careers/>,journal:<Library/>,article:<Story id={id}/>,planner:<Planner/>,apply:<Contact apply id={id}/>,contact:<Contact id={id} brief={brief ? new URLSearchParams('brief='+brief).get('brief') : ''}/>}
  return <div className={current==='home'?'landing':'inner'}>
    <Header page={current}/><main key={hash}>{pages[page]||<Home/>}</main><Footer/>
  </div>
}
