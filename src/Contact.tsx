export default function Contact() {
  return (
    <div className="container" style={{minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      <h1>Get In Touch</h1>
      
      <div style={{fontSize: '1.4rem', margin: '40px 0', maxWidth: '700px', marginLeft: 'auto', marginRight: 'auto'}}>
        <p>I'd love to hear from you!</p>
        <p>Feel free to reach out directly via email:</p>
        
        <div className="card" style={{margin: '40px auto', padding: '30px', fontSize: '2rem'}}>
          <a href="mailto:jalcorn@bu.edu" style={{color: '#60a5fa', fontWeight: 'bold'}}>
            jalcorn@bu.edu
          </a>
        </div>

        <p>Or connect with me on:</p>
        <p style={{marginTop: '20px'}}>
          <a href="https://github.com/goldengoose-1" target="_blank">GitHub</a> {' • '}
        </p>
      </div>

      <p style={{marginTop: '50px', fontSize: '1.1rem', opacity: 0.9}}>
        Thanks for visiting my MET CS601 portfolio!
      </p>
    </div>
  )
}