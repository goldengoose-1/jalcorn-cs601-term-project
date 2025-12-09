export default function Home() {
  return (
    <div className="container" style={{minHeight:'80vh', display:'flex', flexDirection:'column', justifyContent:'center'}}>
      <h1>Hi, I'm Joe Alcorn</h1>
      <p style={{fontSize:'1.5rem', margin:'30px 0'}}>
        Full-Stack Web Developer • React • TypeScript • JavaScript
      </p>
      <p style={{fontSize:'1.3rem', maxWidth:'800px', margin:'0 auto'}}>
        Welcome to my MET CS601 term project portfolio. This site is built with React and TypeScript, 
        uses HTML5 Canvas (see moving particles below), and showcases all 6 class assignments.
      </p>
      <a href="/projects"><button className="btn" style={{marginTop:'40px'}}>View My Projects →</button></a>

      <canvas id="canvas" style={{position:'fixed', top:0, left:0, zIndex:-1}}></canvas>
      <script dangerouslySetInnerHTML={{__html: `
        const c = document.getElementById('canvas');
        c.width = window.innerWidth; c.height = window.innerHeight;
        const ctx = c.getContext('2d');
        const particles = [];
        for(let i=0; i<120; i++){
          particles.push({x:Math.random()*c.width, y:Math.random()*c.height, vx:Math.random()*2-1, vy:Math.random()*2-1});
        }
        function anim(){
          ctx.fillStyle = 'rgba(15,23,42,0.05)'; ctx.fillRect(0,0,c.width,c.height);
          particles.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>c.width) p.vx*=-1; if(p.y<0||p.y>c.height) p.vy*=-1;
            ctx.fillStyle='#60a5fa'; ctx.fillRect(p.x,p.y,4,4);
          });
          requestAnimationFrame(anim);
        }
        anim();
      `}}></script>
    </div>
  )
}