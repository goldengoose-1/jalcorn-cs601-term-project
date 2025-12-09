export default function Projects() {
  const projects = [
    "Interactive Web Form with JavaScript: Real-time validation & DOM manipulation",
    "Asynchronous Web App: JSON creation, Fetch API, Drag-and-Drop reordering",
    "Advanced CSS Portfolio: CSS Grid plus Flexbox responsive layout (this site)",
    "Country Management System: TypeScript interfaces, classes, inheritance",
    "Inventory Management MVP: React product listing with SKU, price, quantity",
    "Inventory Management Update: Detailed product pages with images & routing"
  ]

  return (
    <div className="container">
      <h1>My CS601 Projects</h1>
      <p style={{fontSize:'1.3rem', marginBottom:'40px'}}>
       	Feel free to reach out to me directly if you want to see any of these projects!
      </p>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="card" key={i}>
            <h3>Project {i+1}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </div>
  )
}