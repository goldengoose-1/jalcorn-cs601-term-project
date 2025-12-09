export default function About() {
  return (
    <div className="container">
      <h1>About Me</h1>
      <p style={{fontSize:'1.3rem', maxWidth:'800px', margin:'30px auto'}}>
        I'm Joe Alcorn, a web development student completing MET CS601. 
        I love building responsive websites with React and TypeScript. 
        This portfolio showcases everything I've learned in the course: HTML5, CSS Grid/Flexbox, 
        JavaScript DOM manipulation, asynchronous apps, and more.
      </p>
      <h2>Skills</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))', gap:'20px', maxWidth:'800px', margin:'0 auto'}}>
        {['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'DOM', 'Canvas API', 'Drag & Drop', 'Fetch API', 'Responsive Design'].map(skill => (
          <div className="card" key={skill}>{skill}</div>
        ))}
      </div>
    </div>
  )
}