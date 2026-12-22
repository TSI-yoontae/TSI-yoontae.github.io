// Procedural identity graphic. All curves are illustrative, with no market data.
let shareIntroPending = window.location.pathname.endsWith('/lab.html');
const SignalField = () => {
    const ref = React.useRef(null);
    const pulse = React.useRef(null);
    React.useEffect(() => {
        const canvas = ref.current;
        const c = canvas.getContext('2d');
        if (!c) return;
        let intro;
        function draw() {
            const scale = Math.max(2, Math.min(3, window.devicePixelRatio || 1));
            const rect = canvas.getBoundingClientRect();
            const width = Math.round(rect.width * scale);
            if (!width || !rect.height) return;
            canvas.width = width;
            canvas.height = Math.round(rect.height * scale);
            // Scale only the plot ordinates. Labels and circular markers keep their shape.
            const height = 680 * canvas.height / width;
            const fontSize = Math.max(14, 11.5 * 680 / rect.width);
            const baseline = Math.min(.86 * height, height - fontSize - 29);
            c.setTransform(width/680, 0, 0, width/680, 0, 0);
            const line = (x,y,a,b,color,weight=1) => {
                c.beginPath(); c.moveTo(x,y); c.lineTo(a,b);
                c.strokeStyle=color; c.lineWidth=weight; c.stroke();
            };
            const dot = (x,y,r,color) => {
                c.beginPath(); c.arc(x,y,r,0,Math.PI*2);
                c.fillStyle = color; c.fill();
            };
            const ramp = (x,l,h) => Math.max(0,Math.min(1,(x-l)/(h-l)));
            const envelope = x => Math.min(ramp(x,0,91),ramp(x,680,565));
            const palette = getComputedStyle(canvas);
            const mint = palette.getPropertyValue('--lab-mint').trim();
            const navy = palette.getPropertyValue('--tsi-navy').trim();
            const label = palette.getPropertyValue('--tsi-on-dark-muted').trim();
            const grid = a => 'rgba(171,206,226,'+a+')';
            for(let x=54; x<670; x+=48) {
                for(let y=44; y<=baseline-6; y+=48) {
                    const a = envelope(x);
                    if(((x-54)/48 + (y-44)/48)%3 === 0) {
                        line(x-2.7,y,x+2.7,y,grid(.43*a),.8);
                        line(x,y-2.7,x,y+2.7,grid(.43*a),.8);
                    } else dot(x,y,.85,grid(.23*a));
                }
            }
            const sin = Math.sin;
            const bump = (x,point,s) => Math.exp(-(((x-point)/s)**2));
            function yAt(x,z) {
                const s=x+39*z;
                const base = 205 + 62*z + 16*sin(x/78-1.25*z) + 9*sin(x/33-3*z);
                const hill1 = (58+42*sin(4.4*z))*bump(s,134+99*z,45+18*z);
                const hill2 = (117+72*sin(4.6*z))*bump(s,306+171*z,57+14*z);
                const dip = (25+42*sin(z*3))*bump(s,234+70*z,65);
                const hill3 = (107+43*sin(5.5*z-2.5))*bump(s,510+88*z,43+10*z);
                const local = 6*sin(s/15 - z*5.5) + 7*sin(s/26+z*8.2) + 2*sin(s/9.8+z*4);
                return (19 + .92*(base - hill1 - hill2 + dip - hill3 + local)) * height/400;
            }
            // Keep the lines distinct on small displays.
            const n = Math.max(25, Math.min(51, Math.round(rect.height / 6)));
            for(let i=0; i<=n; i++){
                const z=i/n;
                const g=c.createLinearGradient(0,0,680,0);
                const a=.43+.47*z;
                for (const [stop,v] of [[0,0],[.11,.57],[.24,.83],[.49,1],[.78,.96],[.94,.58],[1,0]]) {
                    g.addColorStop(stop,'rgba('+Math.round(94-36*z)+','+Math.round(224+14*z)+','+Math.round(210-16*z)+','+a*v+')');
                }
                c.beginPath();
                for(let x=0;x<=680;x+=1.6) c.lineTo(x,yAt(x,z));
                c.strokeStyle=g; c.lineWidth=i%7===0?1.55:1.08; c.stroke();
            }
            for(let x=15;x<668;x+=6) {
                for(let i=0; i<=n; i+=3) {
                    const z=i/n;
                    dot(x,yAt(x,z),.74,grid(envelope(x)*(.42+.25*z)));
                }
            }
            // A sampled trace sits in front of the ensemble.
            const sample = x => yAt(x,.60) - 6*sin(.075*x)*height/400;
            c.beginPath();
            for(let x=24;x<=653;x++) c.lineTo(x,sample(x));
            const trace=c.createLinearGradient(24,0,653,0);
            for(const [t,a] of [[0,0],[.15,.75],[.28,.95],[.82,.95],[1,0]])trace.addColorStop(t,'rgba(151,255,226,'+a+')');
            c.strokeStyle='rgba(80,229,196,.14)'; c.lineWidth=10; c.stroke();
            c.strokeStyle=trace; c.lineWidth=2.6; c.stroke();
            for(let x=30; x<650;x+=8)line(x,baseline,x,baseline+((x-30)%48===0?6:3),grid(.44*envelope(x)),.9);
            for(const [x,k] of [[150,'₀'],[278,'₁'],[406,'₂'],[534,'₃']]){
                const y=sample(x);
                c.setLineDash([3,4]);
                line(x,y,x,baseline,grid(.62),.9);c.setLineDash([]);
                dot(x,y,12,'rgba(80,229,196,.22)');dot(x,y,7,navy);dot(x,y,4.8,mint);
                c.fillStyle=label; c.textAlign='center'; c.font=fontSize+'px Inter, Arial, sans-serif';
                c.fillText('t'+k,x,baseline+fontSize+11);
            }
            // Follow the real sampled curve once on the share entry. Percentages
            // keep the marker aligned across resizes without repainting the canvas.
            if (shareIntroPending && pulse.current?.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                shareIntroPending = false;
                const points = Array.from({length: 301}, (_, i) => {
                    const x = 40 + 2*i;
                    return {left: (x/680*100)+'%', top: (sample(x)/height*100)+'%', opacity: Math.min(i/22, (300-i)/22, 1)};
                });
                intro = pulse.current.animate(points, {duration: 4000, delay: 180, easing: 'linear'});
            }
        }
        const ro = new ResizeObserver(draw);
        ro.observe(canvas);
        document.fonts.ready.then(()=>{if (canvas.isConnected) draw();});
        return () => { ro.disconnect(); intro?.cancel(); };
    }, []);
    return <>
        <canvas className="signal-field" width="680" height="400" aria-hidden="true" ref={ref}/>
        <span className="signal-pulse" aria-hidden="true" ref={pulse}/>
    </>;
};
