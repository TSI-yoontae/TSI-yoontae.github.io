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
  const oxford = '#002147';
  const copper = '#ce955b';
  const ivory = opacity=>'rgba(250,248,243,'+opacity+')';
  const gauss=(x,mean,sigma)=>exp(-(((x-mean)/sigma)**2));
  const line=(x,y,u,v,color,w=1)=>{
    c.strokeStyle=color; c.lineWidth=w; c.beginPath(); c.moveTo(x,y);c.lineTo(u,v); c.stroke();
  };
  const dot=(x,y,r,color)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  };
  c.fillStyle=oxford;c.fillRect(0,0,1200,600);
  c.lineCap='round';
  for(let x=0;x<=1200;x+=40) for(let y=20;y<615;y+=40) {
    const s=(.10+.90*(1-gauss(x,600,360)*gauss(y,200,200)))*
       (x>=305&&x<=895&&y>50&&y<360 ? .25 : 1);
    if ((x-40)%160===0 && (y-60)%120===0) {
      const col=ivory(.25*s);
      line(x-4,y,x+4,y,col,1.3);line(x,y-4,x,y+4,col,1.3);
    }else dot(x,y,1.2,ivory(.16*s));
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
  const n=37;
  for(let i=n;i>=0;i--){
    const z=i/n;
    trace(z,i%6===0?1.95:1.35,ivory((.52-.33*z)*(i%6===0?1:.82)));
  }
  for(let x=0;x<1200;x+=12) {
    for(let j=0;j<=n;j+=4)dot(x,wave(x,j/n),1.25,ivory(.45-j*.008));
  }
  const z=.245;
  trace(z,7,oxford);
  trace(z,3.6,copper);
  const runner=phase*1360-80;
  for(const x of [120,356,600,844,1080]){
    const y=wave(x,z), p=gauss(runner,x,95);
    c.setLineDash([5,7]);line(x,y+10,x,610,ivory(.62),1.5);c.setLineDash([]);
    dot(x,y,11+p*3,oxford);dot(x,y,8+p*2,copper);
  }
  if(runner>-60&&runner<1260){
    const y=wave(runner,z);
    dot(runner,y,12,oxford);dot(runner,y,9,copper);dot(runner,y,6,ivory(1));
  }
  const font=(size,weight,spacing,family='Inter')=>{
    c.font=weight+' '+size+'px '+family;c.letterSpacing=spacing+'px';c.textAlign='center';
  };
  const label=(copy,y,size,weight,spacing,fill,family)=>{
    font(size,weight,spacing,family);c.fillStyle=fill;c.fillText(copy,600,y);
  };
  function wordmark(y,size) {
    font(size,715,-.049*size);
    const advance=c.measureText('TSI Lab').width;
    const markWidth=size*1.1, gap=size*.23;
    const left=(1200-markWidth-gap-advance)/2;
    c.save(); c.translate(left,y-size*.86);c.scale(markWidth/43,markWidth/43);
    c.strokeStyle=copper;c.lineWidth=3.4;c.lineCap='round';
    c.stroke(new Path2D('M3 21v5m6-12v16m6-23v22m6-19v13m6-8v15m6-21v16m6-21v12'));c.restore();
    c.fillStyle=ivory(1);c.textAlign='left';c.fillText('TSI Lab',left+markWidth+gap,y);
  }
  wordmark(188,124);
  label('Time Series Intelligence Lab',263,51,700,-1.12,ivory(1),'"EB Garamond"');
  label('Pusan National University',324,35,490,-.85,ivory(.8));
  return canvas.toDataURL('image/png').split(',')[1];
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.join(root,'index.html')).href);
    await page.evaluate(async()=>{
      for(const font of ['715 124px Inter','700 51px "EB Garamond"','490 35px Inter']){
        if(!(await document.fonts.load(font)).length)throw new Error('Missing font: '+font);
      }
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
      .gif({loop:0,delay:Array(frames).fill(50),colours:64,dither:0,effort:5,interFrameMaxError:9,interPaletteMaxError:180})
      .toFile(gif);
    console.log('Animation',fs.statSync(gif).size);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
