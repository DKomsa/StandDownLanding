import { useState } from "react";

const V="#a78bfa",VD="#7c3aed",C="#22d3ee",M="#34d399",A="#fbbf24",R="#f87171";
const BG="#070b12",BG2="#0c1421",CARD="rgba(255,255,255,0.04)",BD="rgba(255,255,255,0.08)";
const T1="#f1f5f9",T2="#94a3b8",T3="#4b5563";

const gl=(x={})=>({background:CARD,border:`1px solid ${BD}`,borderRadius:16,backdropFilter:"blur(12px)",...x});

function Pip({color=V,pulse=false}){
  return <div style={{width:7,height:7,borderRadius:"50%",background:color,flexShrink:0,
    boxShadow:`0 0 8px ${color}`,...(pulse?{animation:"pip 2s ease-in-out infinite"}:{})}} />;
}
function Tag({color=V,children,sm}){
  return <span style={{display:"inline-block",background:`${color}14`,border:`1px solid ${color}28`,
    color,padding:sm?"3px 10px":"5px 13px",borderRadius:100,fontSize:sm?11:12,fontWeight:600,whiteSpace:"nowrap"}}>
    {children}
  </span>;
}
function SLabel({children,color=V}){
  return <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
    <div style={{width:3,height:16,borderRadius:2,background:color}}/>
    <span style={{fontSize:10,fontWeight:800,color,letterSpacing:"0.1em",textTransform:"uppercase"}}>{children}</span>
  </div>;
}

const CHIPS=["I can't switch off","I freeze before tasks","I crash after performing",
  "I overthink everything","I feel emotionally numb","I feel guilty resting","I avoid messages/tasks","I'm not sure"];

function EmailBlock({email,setEmail,onSubmit,submitted,chip,setChip,label="Get early access"}){
  if(!submitted) return(
    <div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:12}}>
        <input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&onSubmit()}
          style={{flex:"1 1 200px",padding:"13px 16px",borderRadius:10,background:"rgba(255,255,255,0.05)",
            border:`1px solid ${BD}`,color:T1,fontSize:15,outline:"none",fontFamily:"inherit"}}/>
        <button onClick={onSubmit}
          style={{padding:"13px 22px",borderRadius:10,border:"none",cursor:"pointer",fontFamily:"inherit",
            background:`linear-gradient(135deg,${V},${VD})`,color:"#fff",fontWeight:700,fontSize:15,
            letterSpacing:"-0.01em",boxShadow:"0 0 32px rgba(124,58,237,0.32)",whiteSpace:"nowrap"}}>
          {label}
        </button>
      </div>
      <p style={{fontSize:12,color:T3,lineHeight:1.6}}>No trauma story required. Not a diagnosis, crisis service, or replacement for professional care.</p>
    </div>
  );
  if(!chip) return(
    <div style={gl({padding:24,borderColor:"rgba(167,139,250,0.18)"})}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
        <Pip color={M} pulse/><span style={{fontSize:14,fontWeight:600,color:M}}>You're on the list.</span>
      </div>
      <p style={{fontSize:14,color:T2,marginBottom:18}}>What feels most familiar right now?</p>
      <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
        {CHIPS.map(c=>(
          <button key={c} onClick={()=>setChip(c)} className="chip"
            style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${BD}`,color:T2,
              padding:"7px 14px",borderRadius:100,fontSize:12,cursor:"pointer",fontFamily:"inherit",transition:"all 0.18s"}}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
  return(
    <div style={gl({padding:20,borderColor:"rgba(52,211,153,0.15)"})}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
        <Pip color={M}/><span style={{fontSize:13,fontWeight:600,color:M}}>"{chip}"</span>
      </div>
      <p style={{fontSize:13,color:T2}}>Thanks — this helps us shape the first assessment paths.</p>
    </div>
  );
}

function HeroViz(){
  return(
    <div style={{position:"relative"}}>
      <div style={{position:"absolute",top:"-10%",right:"-5%",width:220,height:220,borderRadius:"50%",
        background:`radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 70%)`,pointerEvents:"none"}}/>
      <div style={{display:"grid",gap:2,position:"relative"}}>
        <div style={gl({padding:"18px 20px",borderColor:"rgba(52,211,153,0.2)",borderRadius:"16px 16px 4px 4px"})}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <Pip color={M}/>
            <span style={{fontSize:10,fontWeight:800,color:M,letterSpacing:"0.09em",textTransform:"uppercase"}}>Outside — What people see</span>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {["Replies fast","Keeps working","Looks calm","Handles pressure","Helps others"].map(t=>(
              <span key={t} style={{background:"rgba(52,211,153,0.07)",border:"1px solid rgba(52,211,153,0.2)",
                color:M,padding:"4px 12px",borderRadius:100,fontSize:12}}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:20}}>
          <svg width="1" height="20" viewBox="0 0 1 20" style={{overflow:"visible"}}>
            <line x1=".5" y1="0" x2=".5" y2="15" stroke="rgba(251,191,36,0.5)" strokeWidth="1.5" strokeDasharray="3 2"/>
            <polygon points="-4,13 5,13 .5,20" fill="rgba(251,191,36,0.5)"/>
          </svg>
        </div>
        <div style={gl({padding:"18px 20px",borderColor:"rgba(251,191,36,0.22)",background:"rgba(251,191,36,0.02)",borderRadius:4})}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <Pip color={A} pulse/>
            <span style={{fontSize:10,fontWeight:800,color:A,letterSpacing:"0.09em",textTransform:"uppercase"}}>Inside — What it costs</span>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {["Constant scanning","Decision freeze","Guilt when resting","Body tension","Crash after performing","Emotional numbness"].map(t=>(
              <span key={t} style={{background:"rgba(251,191,36,0.07)",border:"1px solid rgba(251,191,36,0.22)",
                color:A,padding:"4px 12px",borderRadius:100,fontSize:12,boxShadow:"0 0 10px rgba(251,191,36,0.06)"}}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:20}}>
          <svg width="1" height="20" viewBox="0 0 1 20" style={{overflow:"visible"}}>
            <line x1=".5" y1="0" x2=".5" y2="15" stroke="rgba(167,139,250,0.6)" strokeWidth="1.5" strokeDasharray="3 2"/>
            <polygon points="-4,13 5,13 .5,20" fill="rgba(167,139,250,0.6)"/>
          </svg>
        </div>
        <div style={gl({padding:"20px",borderColor:"rgba(167,139,250,0.24)",background:"rgba(124,58,237,0.04)",
          borderRadius:"4px 4px 16px 16px",boxShadow:"0 0 40px rgba(124,58,237,0.08)"})}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
            <Pip color={V} pulse/>
            <span style={{fontSize:10,fontWeight:800,color:V,letterSpacing:"0.09em",textTransform:"uppercase"}}>Pattern reveal</span>
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:10,color:T3,fontWeight:800,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:8}}>Main loop</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:5,alignItems:"center"}}>
              {["Pressure","Overcontrol","Exhaustion","Avoidance","Guilt","More pressure"].map((n,i,arr)=>(
                <div key={n} style={{display:"flex",alignItems:"center",gap:5}}>
                  <span style={{background:`${V}10`,border:`1px solid ${V}28`,color:V,padding:"3px 9px",borderRadius:100,fontSize:11,fontWeight:600}}>{n}</span>
                  {i<arr.length-1&&<span style={{color:T3,fontSize:11,opacity:.7}}>→</span>}
                </div>
              ))}
            </div>
          </div>
          <div style={{background:`${V}08`,border:`1px solid ${V}18`,borderRadius:8,padding:"10px 14px",marginBottom:13}}>
            <p style={{fontSize:12,color:T2,lineHeight:1.65,fontStyle:"italic",margin:0}}>
              "This may be less about motivation and more about a system that never fully stands down."
            </p>
          </div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            <Tag color={C} sm>Lower threat load first</Tag>
            <Tag color={M} sm>Strong self-observation</Tag>
          </div>
        </div>
      </div>
    </div>
  );
}

function MapViz(){
  const LAYERS=[
    {label:"Activation mode",color:A,items:["Overdrive","Freeze","Collapse","Tired but wired"]},
    {label:"Protective strategies",color:V,items:["Overcontrol","Avoidance","People-pleasing","Emotional numbing","Perfectionism","Isolation"]},
    {label:"Cost",color:R,items:["Fatigue","Poor recovery","Focus problems","Sleep disruption","Emotional spikes","Shame loop"]},
    {label:"First priority",color:M,items:["Safety","Downshift","Recovery","Boundaries","Micro-activation","Support"]},
  ];
  return(
    <div style={gl({padding:28})}>
      <div className="map-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>
        {LAYERS.map(l=>(
          <div key={l.label}>
            <div style={{textAlign:"center",marginBottom:14}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:6,background:`${l.color}10`,
                border:`1px solid ${l.color}22`,borderRadius:100,padding:"4px 12px"}}>
                <Pip color={l.color} pulse/>
                <span style={{fontSize:10,fontWeight:800,color:l.color,letterSpacing:"0.07em",textTransform:"uppercase"}}>{l.label}</span>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {l.items.map(item=>(
                <div key={item} className="card-hover"
                  style={{background:`${l.color}06`,border:`1px solid ${l.color}18`,borderRadius:8,
                    padding:"8px 12px",display:"flex",alignItems:"center",gap:8,transition:"all 0.2s"}}>
                  <div style={{width:4,height:4,borderRadius:"50%",background:l.color,flexShrink:0,opacity:.8}}/>
                  <span style={{fontSize:12,color:T2,lineHeight:1.4}}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const RTABS=[
  {label:"Your current pattern",color:V,note:"Self-pressure + low recovery",
    body:"Your answers suggest a pattern of high self-pressure, low recovery, and shutdown after sustained effort."},
  {label:"What may be protecting you",color:C,note:"Overcontrol as a safety signal",
    body:"Overcontrol may help you feel prepared, but it can keep your body in a constant readiness state."},
  {label:"What makes it worse",color:A,note:"Overload deepens the loop",
    body:"Trying to force productivity when your system is already overloaded may deepen avoidance and guilt."},
  {label:"What to stabilize first",color:M,note:"Recovery before optimization",
    body:"Start with reducing threat load and making recovery feel predictable, not with adding more goals."},
  {label:"What to avoid",color:R,note:"No added pressure",
    body:"Do not start with intense journaling, trauma digging, or a demanding productivity plan if you are already near shutdown."},
];
const MODES=[
  {mode:"Overdrive",color:A,icon:"⚡",text:"You look productive, but inside you feel tense, rushed, irritable, and unable to stop.",pri:"Downshift."},
  {mode:"Freeze",color:C,icon:"❄",text:"You know what to do, but cannot start. Your mind goes blank or your body feels heavy.",pri:"Micro-activation without pressure."},
  {mode:"Collapse",color:R,icon:"◎",text:"Everything feels too much. Even simple tasks can feel impossible.",pri:"Safety, rest, and tiny anchors."},
  {mode:"Please / Fawn",color:M,icon:"◈",text:"You stay functional by staying useful, agreeable, or needed.",pri:"Boundaries and self-contact."},
  {mode:"Avoidance loop",color:V,icon:"↺",text:"You delay the thing, then guilt makes the thing feel even bigger.",pri:"Lower shame before action."},
];
const PROTECTIVE_MODES=[
  {title:"Threat sprint", color:A,
    feels:"Everything is urgent. One message feels dangerous. You keep checking, rewriting, preparing, proving.",
    generic:"Stress or anxiety",
    first:"Remove one threat signal before trying to work.",
    protocol:"Mute one channel for 25 minutes. Send one containment message: “I’m on it, first pass by 16:00.” Then draft only the rough outline."},
  {title:"Shutdown", color:C,
    feels:"Your body is heavy. The screen feels far away. You know it matters, but nothing turns on.",
    generic:"Low motivation",
    first:"Do not plan yet. Restart the system first.",
    protocol:"Stand up, drink water, open the file, write one ugly sentence. The goal is not progress. The goal is re-entry."},
  {title:"Decision lock", color:V,
    feels:"You can work, but every option feels wrong. You research, compare, restart, and avoid choosing.",
    generic:"Procrastination",
    first:"Cut the decision surface.",
    protocol:"Pick one version for 7 minutes. No new tabs. No better structure. Produce one bad first draft, then reassess."},
  {title:"Masking mode", color:M,
    feels:"You reply, show up, sound normal, and keep functioning. Then you crash when nobody sees it.",
    generic:"You’re doing okay",
    first:"Protect the recovery budget.",
    protocol:"Cancel or delay one non-essential input. Put a no-input block after meetings. Do less before the crash, not after."},
];
const FAQS=[
  {q:"Is StandDown a trauma diagnosis app?",a:"No. StandDown does not diagnose trauma, PTSD, or any other condition. It helps you understand current patterns and build a wellness-oriented stabilization plan."},
  {q:"Do I have to describe what happened to me?",a:"No. StandDown starts with what is happening now: reactions, loops, body signals, recovery, and daily functioning. Sensitive questions are always optional."},
  {q:"Is this therapy?",a:"No. StandDown is not therapy and does not replace professional care. It can support reflection, structure, and follow-through between or outside care."},
  {q:"Who is this for?",a:"People who are still functioning but feel internally exhausted, frozen, overactivated, numb, ashamed, or stuck in repeating stress loops."},
  {q:"What will I get after the assessment?",a:"A Survival Pattern Map, a plain-language report, likely loops and protective strategies, and a stabilization-first plan."},
  {q:"Why not just use a mood tracker?",a:"Mood trackers usually show what you felt. StandDown helps connect what you feel to the pattern underneath and suggests what to stabilize first."},
  {q:"What if I feel unsafe?",a:"StandDown is not a crisis tool. If you feel at risk of harming yourself or someone else, contact local emergency services or a qualified crisis support service immediately."},
];

export default function App(){
  const [h1,sh1]=useState(""); const [hs,shs]=useState(false); const [hc,shc]=useState(null);
  const [c1,sc1]=useState(""); const [cs,scs]=useState(false); const [cc,scc]=useState(null);
  const [tab,setTab]=useState(0);
  const [faq,setFaq]=useState(null);

  return(
    <div style={{background:BG,color:T1,fontFamily:"'Inter',-apple-system,BlinkMacSystemFont,sans-serif",
      minHeight:"100vh",overflowX:"hidden",lineHeight:1.6}}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        input,button{font-family:inherit;}
        input::placeholder{color:#4b5563;}
        @keyframes pip{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.25)}}
        .chip:hover{background:rgba(167,139,250,0.14)!important;border-color:rgba(167,139,250,0.45)!important;color:${T1}!important;}
        .card-hover:hover{transform:translateY(-2px);border-color:rgba(167,139,250,0.18)!important;}
        .nav-a:hover{color:${T1}!important;}
        .faq-row:hover{border-color:rgba(167,139,250,0.16)!important;}
        .tab-b:hover{color:${T1}!important;}
        @media(max-width:768px){
          .hero-grid{grid-template-columns:1fr!important;}
          .three-col{grid-template-columns:1fr!important;}
          .two-col{grid-template-columns:1fr!important;}
          .five-col{grid-template-columns:1fr 1fr!important;}
          .map-grid{grid-template-columns:1fr 1fr!important;}
          .nav-d{display:none!important;}
          .report-tabs{overflow-x:auto!important;scrollbar-width:none!important;}
        }
      `}</style>

      {/* NAV */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,
        background:"rgba(7,11,18,0.9)",backdropFilter:"blur(20px)",
        borderBottom:`1px solid ${BD}`,padding:"0 24px"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",alignItems:"center",
          justifyContent:"space-between",height:60}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="11" fill="none" stroke={V} strokeWidth="1.2" opacity=".4"/>
              <circle cx="12" cy="12" r="6" fill="none" stroke={C} strokeWidth="1" opacity=".5"/>
              <circle cx="12" cy="12" r="3" fill={V} style={{filter:`drop-shadow(0 0 4px ${V})`}}/>
            </svg>
            <span style={{fontWeight:800,fontSize:17,letterSpacing:"-0.03em"}}>StandDown</span>
          </div>
          <div className="nav-d" style={{display:"flex",gap:26,alignItems:"center"}}>
            {[["How it works","#how"],["Your map","#map"],["Why different","#why"],["FAQ","#faq"]].map(([l,h])=>(
              <a key={l} href={h} className="nav-a"
                style={{color:T2,fontSize:13.5,textDecoration:"none",transition:"color 0.2s"}}>{l}</a>
            ))}
            <button style={{background:`linear-gradient(135deg,${V},${VD})`,border:"none",
              color:"#fff",padding:"8px 18px",borderRadius:8,fontSize:13.5,fontWeight:700,cursor:"pointer",letterSpacing:"-0.01em"}}>
              Get early access
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{padding:"108px 24px 72px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,marginBottom:32,
            background:"rgba(167,139,250,0.07)",border:"1px solid rgba(167,139,250,0.2)",borderRadius:100,padding:"6px 16px"}}>
            <Pip color={V} pulse/>
            <span style={{fontSize:11,color:V,fontWeight:800,letterSpacing:"0.09em",textTransform:"uppercase"}}>Trauma-informed private beta</span>
          </div>
          <div className="hero-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:56,alignItems:"start"}}>
            <div>
              <h1 style={{fontSize:"clamp(32px,5vw,62px)",fontWeight:800,lineHeight:1.08,letterSpacing:"-0.03em",marginBottom:20}}>
                You're functioning.<br/>
                <span style={{background:`linear-gradient(135deg,${V} 20%,${C} 100%)`,
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
                  But it still costs<br/>too much.
                </span>
              </h1>
              <p style={{fontSize:"clamp(14px,1.8vw,17px)",color:T2,lineHeight:1.65,marginBottom:10}}>
                Map the survival patterns behind exhaustion, shutdown, overthinking, and self-pressure.
              </p>
              <p style={{fontSize:"clamp(13px,1.5vw,15px)",color:T3,lineHeight:1.75,marginBottom:36}}>
                StandDown starts with a gentle self-assessment, connects your current signals into a personal Survival Pattern Map, and shows what to stabilize first — without asking you to retell your trauma story.
              </p>
              <EmailBlock email={h1} setEmail={sh1} submitted={hs}
                onSubmit={()=>h1.includes("@")&&shs(true)} chip={hc} setChip={shc} label="Get your early map"/>
            </div>
            <HeroViz/>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="why" style={{padding:"72px 24px",background:BG2}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <SLabel color={C}>The gap</SLabel>
          <h2 style={{fontSize:"clamp(24px,4vw,44px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:14}}>
            Functional doesn't always mean regulated.
          </h2>
          <p style={{fontSize:16,color:T2,maxWidth:560,lineHeight:1.7,marginBottom:48}}>
            You can answer messages, do your job, take care of others, and still feel like your body is running a background emergency.
          </p>
          <div className="three-col" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
            {[
              {t:"You keep going, then crash",color:A,b:"You can perform for hours, then lose the rest of the day to numbness, irritability, or shutdown."},
              {t:"Rest doesn't feel safe",color:V,b:"Even when nothing urgent is happening, your mind may keep scanning, planning, replaying, or bracing."},
              {t:"Generic advice misses the mechanism",color:C,b:'"Just relax" does not help when your system treats slowing down as unsafe.'},
            ].map(c=>(
              <div key={c.t} className="card-hover"
                style={gl({padding:28,borderTop:`2px solid ${c.color}28`,transition:"all 0.22s"})}>
                <div style={{width:32,height:32,borderRadius:8,background:`${c.color}10`,border:`1px solid ${c.color}22`,
                  display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16}}>
                  <Pip color={c.color}/>
                </div>
                <h3 style={{fontSize:16,fontWeight:700,marginBottom:10,letterSpacing:"-0.02em",lineHeight:1.3}}>{c.t}</h3>
                <p style={{fontSize:14,color:T2,lineHeight:1.7}}>{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{padding:"72px 24px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <SLabel color={V}>How it works</SLabel>
          <h2 style={{fontSize:"clamp(24px,4vw,44px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:12}}>
            You don't have to start with the story.
          </h2>
          <p style={{fontSize:16,color:T2,maxWidth:520,lineHeight:1.7,marginBottom:48}}>
            StandDown starts with what is happening now: your reactions, loops, body signals, recovery, and daily functioning.
          </p>
          <div style={{display:"grid",gap:3}}>
            {[
              {n:"01",t:"Current-state assessment",color:C,b:"Answer gentle questions about shutdown, overthinking, emotional spikes, sleep, body tension, avoidance, people-pleasing, self-pressure, and recovery."},
              {n:"02",t:"Survival Pattern Map",color:V,b:"StandDown connects current signals into patterns like threat scanning, freeze, overcontrol, collapse, avoidance, and emotional numbing."},
              {n:"03",t:"Plain-language explanation",color:M,b:'Not "you are broken," but "this pattern may have helped you cope — and now it may be costing too much."'},
              {n:"04",t:"Stabilization-first plan",color:A,b:"Small, safe actions that reduce load before demanding growth."},
            ].map((s,i,arr)=>(
              <div key={s.n} className="card-hover"
                style={gl({padding:"20px 24px",display:"flex",gap:20,alignItems:"flex-start",
                  borderLeft:`2px solid ${s.color}28`,transition:"all 0.22s",
                  borderRadius:i===0?"16px 16px 4px 4px":i===arr.length-1?"4px 4px 16px 16px":"4px"})}>
                <span style={{fontSize:12,fontWeight:800,color:s.color,letterSpacing:"0.06em",minWidth:24,opacity:.7,paddingTop:2}}>{s.n}</span>
                <div style={{flex:1}}>
                  <h3 style={{fontSize:16,fontWeight:700,marginBottom:6,letterSpacing:"-0.02em"}}>{s.t}</h3>
                  <p style={{fontSize:14,color:T2,lineHeight:1.7}}>{s.b}</p>
                </div>
                <div style={{width:26,height:26,borderRadius:"50%",background:`${s.color}10`,border:`1px solid ${s.color}25`,
                  display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:2}}>
                  <Pip color={s.color}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section id="map" style={{padding:"72px 24px",background:BG2}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <SLabel color={M}>Survival pattern map</SLabel>
          <h2 style={{fontSize:"clamp(24px,4vw,44px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:12}}>
            See the pattern, not just the symptoms.
          </h2>
          <p style={{fontSize:16,color:T2,maxWidth:540,lineHeight:1.7,marginBottom:40}}>
            StandDown shows how your reactions may connect — so exhaustion, avoidance, shutdown, and self-pressure stop feeling like separate failures.
          </p>
          <MapViz/>
          <p style={{fontSize:12,color:T3,marginTop:20,textAlign:"center"}}>This map is for self-understanding and wellness support. It is not a medical diagnosis.</p>
        </div>
      </section>

      {/* REPORT */}
      <section style={{padding:"72px 24px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <SLabel color={V}>Report preview</SLabel>
          <h2 style={{fontSize:"clamp(24px,4vw,44px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:12}}>
            A report that explains the loop<br/>without blaming you.
          </h2>
          <p style={{fontSize:16,color:T2,maxWidth:500,lineHeight:1.7,marginBottom:40}}>
            Not a score dump. Not "try harder." A plain-language explanation of what may be happening and what to stabilize first.
          </p>
          <div style={gl({padding:0,overflow:"hidden",boxShadow:"0 0 60px rgba(124,58,237,0.07)"})}>
            <div className="report-tabs" style={{display:"flex",borderBottom:`1px solid ${BD}`}}>
              {RTABS.map((t,i)=>(
                <button key={i} className="tab-b" onClick={()=>setTab(i)}
                  style={{padding:"14px 18px",background:"transparent",border:"none",cursor:"pointer",
                    fontFamily:"inherit",fontSize:13,fontWeight:600,whiteSpace:"nowrap",
                    color:tab===i?t.color:T3,borderBottom:tab===i?`2px solid ${t.color}`:"2px solid transparent",
                    transition:"all 0.2s",flexShrink:0}}>
                  {t.label}
                </button>
              ))}
            </div>
            <div style={{padding:"32px 36px"}}>
              <Tag color={RTABS[tab].color} sm>{RTABS[tab].note}</Tag>
              <p style={{fontSize:"clamp(15px,2vw,21px)",lineHeight:1.65,color:T1,fontWeight:500,
                fontStyle:"italic",margin:"20px 0 28px",letterSpacing:"-0.01em"}}>
                "{RTABS[tab].body}"
              </p>
              <div style={{display:"flex",gap:6}}>
                {RTABS.map((_,i)=>(
                  <div key={i} onClick={()=>setTab(i)}
                    style={{flex:tab===i?3:1,height:3,borderRadius:100,cursor:"pointer",transition:"all 0.3s",
                      background:tab===i?RTABS[tab].color:"rgba(255,255,255,0.06)"}}/>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SURVIVAL MODES */}
      <section style={{padding:"72px 24px",background:BG2}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <SLabel color={A}>Survival modes</SLabel>
          <h2 style={{fontSize:"clamp(24px,4vw,44px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:48}}>
            Exhaustion can look different depending<br/>on your survival mode.
          </h2>
          <div className="five-col" style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14}}>
            {MODES.map(m=>(
              <div key={m.mode} className="card-hover"
                style={gl({padding:24,borderTop:`2px solid ${m.color}28`,transition:"all 0.22s"})}>
                <div style={{fontSize:18,marginBottom:12,filter:`drop-shadow(0 0 8px ${m.color})`}}>{m.icon}</div>
                <div style={{fontSize:11,fontWeight:800,color:m.color,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:10}}>{m.mode}</div>
                <p style={{fontSize:13,color:T2,lineHeight:1.65,marginBottom:16}}>{m.text}</p>
                <div style={{borderTop:`1px solid ${BD}`,paddingTop:14}}>
                  <div style={{fontSize:10,color:T3,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:4}}>First priority</div>
                  <div style={{fontSize:13,color:m.color,fontWeight:600}}>{m.pri}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFFERENTIATION — PROTECTIVE MODE ROUTING */}
      <section style={{padding:"72px 24px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <SLabel color={V}>The difference</SLabel>
          <h2 style={{fontSize:"clamp(26px,4.4vw,46px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:14,lineHeight:1.1}}>
            It’s not just how you feel.<br/>
            <span style={{background:`linear-gradient(135deg,${C} 0%,${V} 100%)`,
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              It’s what your system is trying to protect you from.
            </span>
          </h2>
          <p style={{fontSize:16,color:T2,maxWidth:660,lineHeight:1.7,marginBottom:40}}>
            Two people can look equally stuck: avoiding a task, scrolling, overthinking, going blank. But one is in threat mode, another is shut down, and another is locked by too many choices. Each needs a different first move.
          </p>

          {/* Top contrast row */}
          <div className="two-col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:18}}>
            {/* LEFT — Most tools see */}
            <div style={gl({padding:"24px 26px"})}>
              <div style={{fontSize:10,fontWeight:800,color:T3,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:14}}>Most tools see</div>
              <p style={{fontSize:"clamp(16px,2vw,20px)",fontWeight:600,color:T2,lineHeight:1.4,letterSpacing:"-0.01em",fontStyle:"italic",marginBottom:14}}>
                “stressed / tired / anxious / procrastinating”
              </p>
              <p style={{fontSize:13,color:T3,lineHeight:1.6}}>
                Then suggest: breathe, journal, plan, track, build a habit.
              </p>
            </div>

            {/* RIGHT — StandDown looks for (highlighted) */}
            <div style={gl({padding:"24px 26px",borderColor:`${V}30`,
              background:`linear-gradient(180deg, ${V}08, ${C}06)`,
              boxShadow:`0 0 50px ${V}10`})}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
                <Pip color={V} pulse/>
                <span style={{fontSize:10,fontWeight:800,color:V,letterSpacing:"0.1em",textTransform:"uppercase"}}>StandDown looks for</span>
              </div>
              <p style={{fontSize:"clamp(16px,2vw,20px)",fontWeight:700,color:T1,lineHeight:1.4,letterSpacing:"-0.01em",marginBottom:14}}>
                which protective mode is running
              </p>
              <p style={{fontSize:13,color:T2,lineHeight:1.6}}>
                Then routes to the first move your system can actually tolerate.
              </p>
            </div>
          </div>

          {/* Central scenario card */}
          <div style={gl({padding:"24px 28px",marginBottom:24,borderColor:`${C}22`,
            background:`${C}05`})}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
              <Pip color={C}/>
              <span style={{fontSize:10,fontWeight:800,color:C,letterSpacing:"0.1em",textTransform:"uppercase"}}>A real moment</span>
            </div>
            <p style={{fontSize:"clamp(16px,2.1vw,20px)",color:T1,lineHeight:1.55,fontWeight:500,letterSpacing:"-0.01em"}}>
              It’s 11:40. You have one important task due today. You open the laptop, switch tabs, reread the brief, check messages, and still don’t start.
            </p>
          </div>

          {/* 4 protective mode cards — 2x2 grid */}
          <div className="two-col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:36}}>
            {PROTECTIVE_MODES.map(m=>(
              <div key={m.title} className="card-hover"
                style={gl({padding:"26px 28px",borderTop:`2px solid ${m.color}38`,transition:"all 0.22s"})}>
                {/* Title */}
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:18}}>
                  <Pip color={m.color} pulse/>
                  <span style={{fontSize:11,fontWeight:800,color:m.color,letterSpacing:"0.09em",textTransform:"uppercase"}}>{m.title}</span>
                </div>

                {/* When it feels like */}
                <div style={{marginBottom:16}}>
                  <div style={{fontSize:10,fontWeight:800,color:T3,letterSpacing:"0.09em",textTransform:"uppercase",marginBottom:6}}>When it feels like</div>
                  <p style={{fontSize:14,color:T2,lineHeight:1.65}}>{m.feels}</p>
                </div>

                {/* Generic label */}
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18,
                  padding:"8px 12px",background:"rgba(255,255,255,0.025)",border:`1px solid ${BD}`,borderRadius:8}}>
                  <span style={{fontSize:10,fontWeight:800,color:T3,letterSpacing:"0.07em",textTransform:"uppercase",flexShrink:0}}>Generic label</span>
                  <span style={{fontSize:13,color:T3,fontStyle:"italic"}}>“{m.generic}”</span>
                </div>

                {/* StandDown first move */}
                <div style={{borderTop:`1px solid ${BD}`,paddingTop:16,marginBottom:14}}>
                  <div style={{fontSize:10,fontWeight:800,color:m.color,letterSpacing:"0.09em",textTransform:"uppercase",marginBottom:6}}>StandDown first move</div>
                  <p style={{fontSize:15,color:m.color,fontWeight:700,lineHeight:1.4,letterSpacing:"-0.01em"}}>{m.first}</p>
                </div>

                {/* Protocol */}
                <div style={{borderTop:`1px solid ${BD}`,paddingTop:14}}>
                  <div style={{fontSize:10,fontWeight:800,color:T3,letterSpacing:"0.09em",textTransform:"uppercase",marginBottom:6}}>Protocol</div>
                  <p style={{fontSize:13,color:T2,lineHeight:1.65}}>{m.protocol}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom punchline */}
          <div style={{textAlign:"center",marginTop:8}}>
            <p style={{fontSize:"clamp(20px,3vw,32px)",fontWeight:800,letterSpacing:"-0.025em",lineHeight:1.18,marginBottom:14,color:T1}}>
              The problem is not always discipline.<br/>
              <span style={{background:`linear-gradient(135deg,${C} 0%,${V} 100%)`,
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
                Sometimes the next step is wrong for the mode you’re in.
              </span>
            </p>
            <p style={{fontSize:15,color:T2,lineHeight:1.7,maxWidth:580,margin:"0 auto"}}>
              StandDown helps identify the mode first, so the next move is small enough to work.
            </p>
          </div>
        </div>
      </section>

      {/* STABILIZATION */}
      <section style={{padding:"72px 24px",background:BG2}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <SLabel color={V}>Your first plan</SLabel>
          <h2 style={{fontSize:"clamp(24px,4vw,44px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:12}}>
            Stabilization before optimization.
          </h2>
          <p style={{fontSize:16,color:T2,maxWidth:520,lineHeight:1.7,marginBottom:44}}>
            Your first plan is not about becoming a perfect person. It is about making the next step safe enough to take.
          </p>
          <div className="three-col" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
            {[
              {label:"If your map shows overdrive",color:A,items:["Reduce evening threat cues","Short body downshift","Close open loops earlier","Lower decision load",'Track "tired but wired" moments']},
              {label:"If your map shows freeze",color:C,items:["30-second start ritual","Remove one decision","Use visible micro-wins","Pair action with a sensory anchor","Stop before the shame spiral starts"]},
              {label:"If your map shows collapse",color:V,items:["Safety check","Minimum viable day","Gentle contact with body","Low-demand support prompt","Professional support if risk signals appear"]},
            ].map(p=>(
              <div key={p.label} style={gl({padding:28,borderTop:`2px solid ${p.color}28`})}>
                <div style={{fontSize:11,fontWeight:800,color:p.color,letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:20}}>{p.label}</div>
                {p.items.map(item=>(
                  <div key={item} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:12}}>
                    <div style={{width:5,height:5,borderRadius:"50%",background:p.color,flexShrink:0,marginTop:7,opacity:.7}}/>
                    <span style={{fontSize:13,color:T2,lineHeight:1.55}}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELIEF */}
      <section style={{padding:"80px 24px",background:`radial-gradient(ellipse at 50% 100%, rgba(52,211,153,0.06) 0%, ${BG} 60%)`}}>
        <div style={{maxWidth:640,margin:"0 auto",textAlign:"center"}}>
          <h2 style={{fontSize:"clamp(26px,4vw,48px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:18,lineHeight:1.15}}>
            The goal is not to label you.<br/>
            <span style={{background:`linear-gradient(135deg,${M},${C})`,
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              It is to make the next step<br/>feel possible.
            </span>
          </h2>
          <p style={{fontSize:"clamp(14px,1.8vw,17px)",color:T2,lineHeight:1.8}}>
            When the pattern makes sense, the problem becomes less mysterious.<br/>
            When the next step feels safe enough, it becomes easier to start.<br/>
            When progress is visible, it becomes easier to continue.
          </p>
        </div>
      </section>

      {/* SCIENCE */}
      <section style={{padding:"72px 24px",background:BG2}}>
        <div style={{maxWidth:680,margin:"0 auto"}}>
          <SLabel color={T3}>Design &amp; scope</SLabel>
          <h2 style={{fontSize:"clamp(22px,3vw,36px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:14}}>
            Trauma-informed by design.<br/>Wellness-first by scope.
          </h2>
          <p style={{fontSize:15,color:T2,lineHeight:1.8,marginBottom:32}}>
            StandDown is inspired by trauma-informed principles and validated screening-style tools, but it is designed as a non-medical self-support product. It helps users reflect, notice patterns, and follow wellness-oriented stabilization steps.
          </p>
          <div style={gl({padding:"20px 24px",borderColor:"rgba(251,191,36,0.14)",background:"rgba(251,191,36,0.025)",display:"flex",gap:14,alignItems:"flex-start"})}>
            <div style={{width:22,height:22,borderRadius:"50%",background:`${A}16`,border:`1px solid ${A}35`,
              display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
              <span style={{fontSize:11,color:A,fontWeight:800}}>i</span>
            </div>
            <p style={{fontSize:13,color:T2,lineHeight:1.75}}>
              StandDown is not a medical device, diagnostic tool, crisis service, or replacement for professional care. It does not diagnose, treat, cure, or prevent any condition. You can skip sensitive questions. If your symptoms feel severe, unsafe, or worsening, StandDown will encourage you to contact a qualified professional or local emergency support.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{padding:"88px 24px",background:`radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.13) 0%, ${BG} 70%)`}}>
        <div style={{maxWidth:540,margin:"0 auto",textAlign:"center"}}>
          <h2 style={{fontSize:"clamp(26px,4vw,46px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:14}}>
            Get your early<br/>survival-pattern map.
          </h2>
          <p style={{fontSize:16,color:T2,lineHeight:1.7,marginBottom:36}}>
            Join the private beta for people who are functioning, exhausted, and ready to understand the pattern underneath.
          </p>
          <EmailBlock email={c1} setEmail={sc1} submitted={cs}
            onSubmit={()=>c1.includes("@")&&scs(true)} chip={cc} setChip={scc}/>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{padding:"72px 24px",background:BG2}}>
        <div style={{maxWidth:700,margin:"0 auto"}}>
          <SLabel color={T3}>FAQ</SLabel>
          <h2 style={{fontSize:"clamp(22px,3vw,36px)",fontWeight:800,letterSpacing:"-0.03em",marginBottom:36}}>Common questions</h2>
          <div style={{display:"grid",gap:3}}>
            {FAQS.map((f,i)=>(
              <div key={i} className="faq-row" onClick={()=>setFaq(faq===i?null:i)}
                style={gl({padding:"18px 22px",cursor:"pointer",transition:"all 0.2s",
                  borderRadius:i===0?"16px 16px 4px 4px":i===FAQS.length-1?"4px 4px 16px 16px":"4px"})}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16}}>
                  <span style={{fontSize:15,fontWeight:600,color:faq===i?T1:T2}}>{f.q}</span>
                  <span style={{color:T3,fontSize:18,flexShrink:0,fontWeight:300,
                    display:"inline-block",transform:faq===i?"rotate(45deg)":"none",transition:"transform 0.2s"}}>+</span>
                </div>
                {faq===i&&<p style={{fontSize:14,color:T2,marginTop:14,lineHeight:1.75}}>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{borderTop:`1px solid ${BD}`,padding:"28px 24px",display:"flex",justifyContent:"center",alignItems:"center",gap:10}}>
        <svg width="20" height="20" viewBox="0 0 24 24" style={{opacity:.4}}>
          <circle cx="12" cy="12" r="11" fill="none" stroke={V} strokeWidth="1.2"/>
          <circle cx="12" cy="12" r="3" fill={V}/>
        </svg>
        <span style={{fontWeight:800,fontSize:14,letterSpacing:"-0.03em",opacity:.4}}>StandDown</span>
        <span style={{fontSize:13,color:T3,opacity:.4}}>— Survival Pattern Map</span>
      </footer>
    </div>
  );
}
