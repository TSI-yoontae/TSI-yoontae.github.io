// Standalone artwork renderer. The site loads neither Playwright nor sharp.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');

function drawCard(phase) {
  const canvas = document.querySelector('#share');
  const c=canvas.getContext('2d',{alpha:false});
  const k=canvas.width/1200;
  c.setTransform(k,0,0,k,0,0);
  const tau=2*Math.PI, t=phase*tau, {sin,cos,exp}=Math;
  const text = '#fcfdff';
  const accent = '#77b5ff';
  const low = '#b7cef7';
  const rgba=(rgb,a)=>'rgba('+rgb.join(',')+','+a+')';
  const mix=(a,b,x)=>a.map((v,i)=>Math.round(v+(b[i]-v)*x));
  const gauss=(x,mean,sigma)=>exp(-(((x-mean)/sigma)**2));
  const line=(x,y,u,v,color,w=1)=>{
    c.strokeStyle=color; c.lineWidth=w; c.beginPath(); c.moveTo(x,y);c.lineTo(u,v); c.stroke();
  };
  const dot=(x,y,r,color)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  };
  const bg=c.createLinearGradient(0,0,0,600);
  const stops=['#08172f','#0b2044','#0a2964'];
  stops.forEach((col,i)=>bg.addColorStop(i*.5,col));
  c.fillStyle=bg;c.fillRect(0,0,1200,600);
  const grid=[133,181,255];
  c.lineCap='round';
  for(let x=0;x<=1200;x+=40) for(let y=20;y<615;y+=40) {
    const s=(.10+.90*(1-gauss(x,600,360)*gauss(y,200,200)))*
       (x>=305&&x<=895&&y>50&&y<360 ? .25 : 1);
    if ((x-40)%160===0 && (y-60)%120===0) {
      const col=rgba(grid,.35*s);
      line(x-4,y,x+4,y,col,1.3);line(x,y-4,x,y+4,col,1.3);
    }else dot(x,y,1.2,rgba(grid,.23*s));
  }
  // The rear samples move in phase with the foreground. All paths loop at 2π.
  const wave=(x,z)=>{
    const shift=13*sin(t+z*2.5)+9*cos(t+x/195-1.7*z);
    const X=x+shift;
    const a=470+117*z;
    const left=gauss(X,72+244*z,122+58*z)*(195-73*z+26*sin(t+.7));
    const right=gauss(X,997+193*z,111+70*z)*(166+42*sin(z*3.8)+30*cos(t-.6));
    const bowl=59*gauss(X,306+128*z,125);
    const mid=(47+17*cos(t))*gauss(X,693-155*z,122);
    return a-left-right+bowl-mid+15*sin(X/82+z*3.5+t)+9*sin(X/49-z*5.1-t)+4*sin(X/22+z*6+t);
  };
  const trace=(z,weight,style)=>{
    c.strokeStyle=style;c.lineWidth=weight;c.beginPath();
    for(let x=-3;x<=1203;x+=2)c.lineTo(x,wave(x,z));
    c.stroke();
  };
  const blue=[61,124,255],cyan=[80,214,255];
  const n=37;
  for(let i=n;i>=0;i--){
    const z=i/n;
    const grad=c.createLinearGradient(0,0,1200,0);
    for(let x=0;x<=1200;x+=100){
      const v=.5+.5*cos(x/132+z*3);
      const col=mix(blue,cyan,v*.93);
      grad.addColorStop(x/1200,rgba(col,(.68-.42*z)*(i%6===0?1:.83)));
    }
    trace(z,i%6===0?2.35:1.55,grad);
  }
  const z=.245;
  const bright='#9ee6ff';
  trace(z,3,bright);
  for(let x=0;x<1200;x+=12) {
    for(let j=0;j<38;j+=4)dot(x,wave(x,j/n),1.3,rgba([191,228,255],.6-j*.01));
  }
  const runner=phase*1360-80;
  for(const x of [120,356,600,844,1080]){
    const y=wave(x,z), p=gauss(runner,x,95);
    c.setLineDash([5,7]);line(x,y+10,x,610,rgba(grid,.8),1.5);c.setLineDash([]);
    dot(x,y,18+13*p,rgba([119,217,255],.22+.18*p));
    dot(x,y,9+p*3,'#102856');dot(x,y,6+p*2,bright);
  }
  if(runner>-60&&runner<1260){
    const y=wave(runner,z);
    const light=c.createRadialGradient(runner,y,0,runner,y,49);
    light.addColorStop(0,rgba(cyan,.94));light.addColorStop(1,rgba(cyan,0));
    dot(runner,y,49,light);dot(runner,y,7,'#fff');
  }
  const font=(size,weight,spacing)=>{
    c.font=weight+' '+size+'px Inter,Arial,sans-serif';c.letterSpacing=spacing+'px';c.textAlign='center';
  };
  const label=(copy,y,size,weight,spacing,fill)=>{
    font(size,weight,spacing);c.fillStyle=fill;c.fillText(copy,600,y);
  };
  function wordmark(y,size) {
    font(size,715,-.049*size);
    const advance=c.measureText('TSI Lab').width;
    const markWidth=size*1.1, gap=size*.23;
    const left=(1200-markWidth-gap-advance)/2;
    c.save(); c.translate(left,y-size*.86);c.scale(markWidth/43,markWidth/43);
    c.strokeStyle=accent;c.lineWidth=3.4;c.lineCap='round';
    c.stroke(new Path2D('M3 21v5m6-12v16m6-23v22m6-19v13m6-8v15m6-21v16m6-21v12'));c.restore();
    c.fillStyle=text;c.textAlign='left';c.fillText('TSI Lab',left+markWidth+gap,y);
  }
  wordmark(188,124);
  label('Time Series Intelligence Lab',264,44,575,-1.5,text);
  label('Pusan National University',324,35,490,-.85,low);
  return canvas.toDataURL('image/png').split(',')[1];
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.join(root,'index.html')).href);
    await page.evaluate(async()=>{
      await Promise.all([480,555,685,735].map(w=>document.fonts.load(w+' 100px Inter')));
      const canvas=document.createElement('canvas');canvas.id='share';canvas.width=2400;canvas.height=1200;
      document.body.append(canvas);
    });
    const render=async phase=>Buffer.from(await page.evaluate(drawCard,phase),'base64');
    const hero=await render(0);
    const dir=path.join(root,'share');
    fs.mkdirSync(dir,{recursive:true});
    const poster=path.join(dir,'tsi-lab-signal.png');
    await sharp(hero).resize(1200,600).removeAlpha().png({compressionLevel:9}).toFile(poster);
    console.log('Poster',fs.statSync(poster).size);
    if(process.argv.includes('--poster-only'))return;
    const width=720,height=360,frames=80;
    const pixels=Buffer.alloc(width*height*3*frames);
    await page.evaluate(()=>{
      const canvas=document.querySelector('#share');
      canvas.width=1600;canvas.height=800;
    });
    for(let i=0;i<frames;i++){
      const frame=await render(i/frames);
      const raw=await sharp(frame).resize(width,height).removeAlpha().raw().toBuffer();
      raw.copy(pixels,i*width*height*3);
      if(i%20===0)console.log('Rendered',i);
    }
    const gif=path.join(dir,'tsi-lab-signal.gif');
    await sharp(pixels,{raw:{width,height:height*frames,channels:3,pageHeight:height}})
      .gif({loop:0,delay:Array(frames).fill(50),colours:128,dither:0,effort:5,interFrameMaxError:9,interPaletteMaxError:180})
      .toFile(gif);
    console.log('Animation',fs.statSync(gif).size);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
