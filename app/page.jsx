"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const [form, setForm] = useState({"name": "", "email": "", "message": ""});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      
      const data = await res.json();
      
      if (data.success) {
        setDone(true);
        setForm({"name": "", "email": "", "message": ""});
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <div>
      <nav className="glass" style={{position:"fixed",top:0,width:"100%",padding:"16px 0",zIndex:50,background:"rgba(102,126,234,0.9)",backdropFilter:"blur(12px)"}}>
        <div className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h1 className="gradient-text" style={{fontSize:24,fontWeight:700}}>Guitar Chords & Strumming Patterns</h1>
          <div style={{display:"flex",gap:24}}>
            <a href="#features" style={{color:"white",textDecoration:"none"}}>Features</a>
            <a href="#pricing" style={{color:"white",textDecoration:"none"}}>Pricing</a>
            <a href="#testimonials" style={{color:"white",textDecoration:"none"}}>Reviews</a>
            <a href="#faq" style={{color:"white",textDecoration:"none"}}>FAQ</a>
            <a href="#contact" style={{color:"white",textDecoration:"none"}}>Contact</a>
          </div>
        </div>
      </nav>

      <main style={{paddingTop:80}}>
        <section style={{textAlign:"center",padding:"120px 24px",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div className="container">
            <h1 style={{fontSize:64,fontWeight:900,marginBottom:24,lineHeight:1.2}}>Master Guitar Chords & Strumming Effortlessly Today!</h1>
            <p style={{fontSize:24,opacity:0.9,marginBottom:40,maxWidth:800,margin:"0 auto 40px"}}>Learn essential chords, perfect your strumming patterns, and start playing your favorite songs with ease.</p>
            <button style={{padding:"16px 48px",fontSize:18,fontWeight:700,background:"rgba(255,255,255,0.3)",border:"none",borderRadius:12,cursor:"pointer",color:"white"}}>Start Learning Now</button>
          </div>
        </section>

        <section id="features" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Features</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🎸</div><h3 style={{fontSize:20,marginBottom:12}}>Beginner Guitar Chords</h3><p style={{opacity:0.8}}>Step-by-step guides to mastering the most popular and essential chords for beginners.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🎶</div><h3 style={{fontSize:20,marginBottom:12}}>Strumming Pattern Lessons</h3><p style={{opacity:0.8}}>Learn 10+ strumming patterns ranging from simple to advanced styles, complete with video tutorials.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>📖</div><h3 style={{fontSize:20,marginBottom:12}}>Chord Charts & Diagrams</h3><p style={{opacity:0.8}}>Access detailed chord charts with finger placement for ease of learning.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🎥</div><h3 style={{fontSize:20,marginBottom:12}}>Video Tutorials</h3><p style={{opacity:0.8}}>Engaging video lessons to demonstrate chords, patterns, and techniques in an easy-to-understand form</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>⚡</div><h3 style={{fontSize:20,marginBottom:12}}>Quick Tips & Tricks</h3><p style={{opacity:0.8}}>Pro tips to help you improve your transitions, timing, and overall playing speed.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🌎</div><h3 style={{fontSize:20,marginBottom:12}}>Global Community of Learners</h3><p style={{opacity:0.8}}>Connect with fellow guitar enthusiasts, share progress, and motivate each other.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>📚</div><h3 style={{fontSize:20,marginBottom:12}}>Printable Practice Sheets</h3><p style={{opacity:0.8}}>Downloadable resources for offline practice sessions to refine your skills.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✔️</div><h3 style={{fontSize:20,marginBottom:12}}>Step-by-Step Learning Path</h3><p style={{opacity:0.8}}>A structured learning journey to guide you from beginner to intermediate skill levels.</p></div>
          </div>
        </section>

        <section id="pricing" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Pricing</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Free Plan</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$0<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Access to basic chord charts</li>
<li style={{padding:8}}>✓ 2 beginner video tutorials</li>
<li style={{padding:8}}>✓ Printable practice sheets</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Pro Plan</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$15<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Full access to tutorials</li>
<li style={{padding:8}}>✓ Advanced strumming lessons</li>
<li style={{padding:8}}>✓ Chord progression guides</li>
<li style={{padding:8}}>✓ Personalized feedback</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Ultimate Plan</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$30<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ All Pro Plan features</li>
<li style={{padding:8}}>✓ Custom practice plan</li>
<li style={{padding:8}}>✓ 1-on-1 coaching sessions</li>
<li style={{padding:8}}>✓ Exclusive community access</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          </div>
        </section>

        <section id="testimonials" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Testimonials</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>I never thought I’d be able to play guitar so easily! The step-by-step tutorials and community support have been a game changer for me.</p><div><strong>Sarah Williams</strong> - Beginner Guitarist</div></div>
          <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>The chord charts and strumming guides are top-notch. My students are learning faster than ever before.</p><div><strong>Mark Johnson</strong> - Music Teacher</div></div>
          </div>
        </section>

        <section id="faq" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>FAQ</h2>
          <div>
            <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>What equipment do I need to start learning?</h3><p style={{opacity:0.8}}>All you need is an acoustic or electric guitar, a tuner, and a few minutes each day to practice. We provide all the learning materials.</p></div>
          <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>Are the lessons suitable for beginners?</h3><p style={{opacity:0.8}}>Yes, our lessons are beginner-friendly and start from the basics of guitar playing.</p></div>
          </div>
        </section>

        <section id="contact" className="container" style={{padding:"80px 24px",maxWidth:600}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Contact Us</h2>
          <div className="glass">
            {done ? (
              <div style={{textAlign:"center"}}>
                <h2 style={{fontSize:32,marginBottom:16}}>✓ Thank You!</h2>
                <p style={{marginBottom:24}}>We'll be in touch soon.</p>
                <button onClick={() => setDone(false)}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Name</label><input type="text" name="name" placeholder="" required={true} value={form.name} onChange={handleChange} /></div>
                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Email</label><input type="email" name="email" placeholder="" required={true} value={form.email} onChange={handleChange} /></div>
                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Message</label><textarea name="message" placeholder="" required={true} value={form.message} onChange={handleChange} rows="5" /></div>
                
                {error && <div style={{padding:16,background:"#ef4444",borderRadius:8,marginBottom:16,marginTop:16}}>{error}</div>}
                
                <button type="submit" disabled={loading} style={{marginTop:24,opacity:loading?0.5:1}}>
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="glass" style={{padding:"48px 24px",textAlign:"center",marginTop:80}}>
        <p>© 2024 Guitar Chords & Strumming Patterns - Built with AI</p>
      </footer>
    </div>
  );
}
