export default function Resume() {
  return (
    <div className="container">
      <h1>Resume</h1>
      
      {/* Your photo */}
      <img 
        src="/profile.jpg" 
        alt="Joe Alcorn – Governance, Risk & Compliance Analyst" 
        style={{
          width:'280px', 
          height:'280px', 
          borderRadius:'50%', 
          margin:'30px auto', 
          display:'block', 
          border:'6px solid #60a5fa',
          objectFit:'cover'
        }} 
      />

      <div style={{maxWidth:'900px', margin:'0 auto', textAlign:'left', background:'rgba(255,255,255,0.1)', padding:'50px', borderRadius:'16px', backdropFilter:'blur(10px)'}}>
        <h2 style={{textAlign:'center', fontSize:'2.2rem'}}>Joe Alcorn</h2>
        <p style={{textAlign:'center', fontSize:'1.3rem', opacity:0.9}}>jalcorn@bu.edu | Boston University MET CS601</p>

        <h2 style={{marginTop:'50px', color:'#60a5fa'}}>Professional Experience</h2>
        <p style={{fontSize:'1.2rem'}}>
          <strong>Governance, Risk & Compliance (GRC) Analyst – Cyber Supply Chain Risk Management</strong><br/>
          Aerospace & Defense Company (Fortune 500)<br/>
          • Lead third-party cyber risk assessments and Foreign Ownership, Control, or Influence (FOCI) analysis<br/>
          • Manage vendor security posture using NIST 800-171, CMMC, and DFARS 252.204-7012 frameworks<br/>
          • Perform due diligence on international suppliers and maintain compliance with ITAR/EAR
        </p>

        <h2 style={{marginTop:'40px', color:'#60a5fa'}}>Education</h2>
        <p>Boston University Metropolitan College<br/>
        Web Application Development (CS601) – Current Student</p>

        <h2 style={{marginTop:'40px', color:'#60a5fa'}}>Technical Skills</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))', gap:'15px', margin:'20px 0'}}>
          {['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'DOM API', 'Canvas', 'Drag & Drop', 'Git/GitHub', 'Responsive Design', 'Cybersecurity', 'Risk Management', 'CMMC', 'NIST 800-171'].map(s => (
            <div key={s} className="card" style={{padding:'12px', textAlign:'center'}}>{s}</div>
          ))}
        </div>

        <h2 style={{marginTop:'40px', color:'#60a5fa'}}>CS601 Course Projects</h2>
        <ul style={{lineHeight:'2.2', fontSize:'1.1rem'}}>
          <li>Interactive Web Form with real-time JavaScript validation</li>
          <li>Asynchronous Drag-and-Drop JSON web app</li>
          <li>Advanced responsive portfolio using CSS Grid + Flexbox (this site)</li>
          <li>TypeScript Country Management System with classes & inheritance</li>
          <li>React Inventory Management MVP with routing</li>
          <li>React product detail pages with images and dynamic data</li>
        </ul>

        <div style={{textAlign:'center', marginTop:'50px'}}>
          <a href="/profile.jpg" download>
            <button className="btn" style={{fontSize:'1.2rem', padding:'15px 40px'}}>
              Download Resume PDF (add later)
            </button>
          </a>
        </div>
      </div>
    </div>
  )
}