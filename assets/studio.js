/* studio.js: an original "studio photography" renderer for product stand-ins.
   Every <canvas class="studio" data-object="..."> is rendered once from simple solids (raymarched, soft-box lit,
   transparent background with a contact shadow, or a full-bleed dark/light set) and then stays a still image.
   Replace any canvas with the brand's own product photo when one exists: <img class="shot" ...>.

   Attributes
     data-object   a preset name (see STUDIO.presets) or the name of an object registered with STUDIO.define()
     data-color    any CSS colour; default is the page accent (var(--accent))
     data-color2   second material colour; default a light neutral
     data-set      "none" (default, transparent) | "light" | "dark" | "accent"  (full-bleed studio set)
     data-view     "yaw,pitch"  camera angle in degrees, default from the preset
     data-zoom     1 = whole object, 2 = close-up; default 1
     data-pan      "x,y" shift of the look-at point in object units
   Objects are lists of solids: {s:'box'|'cyl'|'ball'|'pill'|'torus'|'cone', at:[x,y,z], rot:[deg,deg,deg], ...size,
     c:'accent'|'second'|'dark'|'light'|'metal'|'glass'|'glow'|'#hex', rough:0..1, metal:0..1, cut:true}
     box: size:[w,h,d], r | cyl: r, h, e (edge rounding) | ball: r | pill: r, h | torus: r, t | bend: from, via, to (points), r: a smooth tube pulled toward via | cone: r1 (bottom), r2 (top), h, e
     A solid with cut:true is carved out of everything listed before it. y is up; the floor is at y = 0. */
(function () {
  var presets = {
    speaker: { view: [24, 12], parts: [
      { s: 'cyl', at: [0, .86, 0], r: .62, h: 1.66, e: .2, c: 'accent', rough: .75 },
      { s: 'cyl', at: [0, 1.7, 0], r: .44, h: .03, e: .015, c: 'dark', rough: .12 },
      { s: 'cyl', at: [0, .04, 0], r: .5, h: .08, e: .02, c: 'dark', rough: .5 }] },
    bottle: { view: [20, 6], parts: [
      { s: 'cyl', at: [0, .95, 0], r: .42, h: 1.9, e: .12, c: 'accent', rough: .38, metal: .35 },
      { s: 'cyl', at: [0, 2.0, 0], r: .3, h: .22, e: .06, c: 'accent', rough: .38, metal: .35 },
      { s: 'cyl', at: [0, 2.28, 0], r: .33, h: .36, e: .05, c: 'second', rough: .3 },
      { s: 'torus', at: [0, 2.56, 0], rot: [90, 0, 0], r: .17, t: .045, c: 'second', rough: .3 }] },
    lamp: { view: [28, 10], parts: [
      { s: 'cyl', at: [0, .05, 0], r: .55, h: .1, e: .04, c: 'metal', rough: .28, metal: 1 },
      { s: 'cyl', at: [0, .95, 0], r: .045, h: 1.8, e: .02, c: 'metal', rough: .2, metal: 1 },
      { s: 'ball', at: [0, 1.98, 0], r: .46, c: 'glow' },
      { s: 'cone', at: [0, 2.2, 0], r1: .82, r2: .5, h: .62, e: .05, c: 'accent', rough: .45 }] },
    mug: { view: [34, 18], parts: [
      { s: 'cyl', at: [0, .62, 0], r: .56, h: 1.24, e: .1, c: 'accent', rough: .3 },
      { s: 'cyl', at: [0, .8, 0], r: .49, h: 1.2, e: .08, c: 'second', rough: .3, cut: true },
      { s: 'cyl', at: [0, .9, 0], r: .49, h: .04, e: .01, c: '#3a2014', rough: .1 },
      { s: 'torus', at: [.62, .64, 0], r: .3, t: .075, c: 'accent', rough: .3 }] },
    jar: { view: [18, 14], parts: [
      { s: 'cyl', at: [0, .5, 0], r: .74, h: 1.0, e: .16, c: 'second', rough: .22 },
      { s: 'cyl', at: [0, 1.17, 0], r: .77, h: .34, e: .06, c: 'accent', rough: .35, metal: .5 }] },
    box: { view: [36, 18], parts: [
      { s: 'box', at: [0, .6, 0], size: [1.7, 1.2, 1.2], r: .05, c: 'accent', rough: .6 },
      { s: 'box', at: [0, 1.06, 0], size: [1.72, .3, 1.22], r: .05, c: 'second', rough: .6 }] },
    camera: { view: [28, 10], parts: [
      { s: 'box', at: [0, .72, 0], size: [2.0, 1.24, .66], r: .2, c: 'accent', rough: .5 },
      { s: 'cyl', at: [0, .72, .46], rot: [90, 0, 0], r: .5, h: .5, e: .06, c: 'dark', rough: .3 },
      { s: 'cyl', at: [0, .72, .72], rot: [90, 0, 0], r: .42, h: .1, e: .03, c: 'metal', rough: .25, metal: 1 },
      { s: 'ball', at: [0, .72, .5], r: .34, c: 'glass' },
      { s: 'cyl', at: [.66, 1.38, 0], r: .13, h: .12, e: .03, c: 'metal', rough: .2, metal: 1 },
      { s: 'box', at: [-.6, 1.36, 0], size: [.5, .1, .3], r: .04, c: 'dark', rough: .4 }] },
    buds: { view: [16, 8], parts: [
      { s: 'ball', at: [-.55, 1.25, 0], r: .4, c: 'light', rough: .16 },
      { s: 'pill', at: [-.38, .72, .08], rot: [0, 0, 6], r: .14, h: .9, c: 'light', rough: .16 },
      { s: 'ball', at: [-.8, 1.32, .22], r: .21, c: 'second', rough: .5 },
      { s: 'ball', at: [.55, 1.25, 0], r: .4, c: 'light', rough: .16 },
      { s: 'pill', at: [.38, .72, .08], rot: [0, 0, -6], r: .14, h: .9, c: 'light', rough: .16 },
      { s: 'ball', at: [.8, 1.32, .22], r: .21, c: 'second', rough: .5 }] },
    plant: { view: [20, 12], parts: [
      { s: 'cone', at: [0, .45, 0], r1: .42, r2: .58, h: .9, e: .05, c: 'second', rough: .55 },
      { s: 'cyl', at: [0, .9, 0], r: .5, h: .06, e: .02, c: '#3b2a20', rough: .9 },
      { s: 'pill', at: [0, 1.6, 0], r: .15, h: 1.2, c: 'accent', rough: .5 },
      { s: 'pill', at: [.32, 1.42, .05], rot: [0, 0, -32], r: .13, h: 1.0, c: 'accent', rough: .5 },
      { s: 'pill', at: [-.32, 1.42, .05], rot: [0, 0, 32], r: .13, h: 1.0, c: 'accent', rough: .5 },
      { s: 'pill', at: [0, 1.38, .3], rot: [30, 0, 0], r: .12, h: .9, c: 'accent', rough: .5 }] },
    card: { view: [-24, 12], parts: [
      { s: 'box', at: [0, 1.05, 0], rot: [-14, 0, 16], size: [2.3, 1.45, .04], r: .02, c: 'accent', rough: .3, metal: .55 },
      { s: 'box', at: [-.72, .98, .06], rot: [-14, 0, 16], size: [.32, .24, .05], r: .02, c: 'metal', rough: .25, metal: 1 }] },
    slab: { view: [-30, 14], parts: [
      { s: 'box', at: [0, 1.3, 0], rot: [-6, 0, 0], size: [1.24, 2.56, .12], r: .058, c: 'accent', rough: .32, metal: .75 },
      { s: 'box', at: [0, 1.3, .035], rot: [-6, 0, 0], size: [1.17, 2.49, .075], r: .03, c: 'dark', rough: .05 }] },
    chip: { view: [30, 38], parts: [
      { s: 'box', at: [0, .1, 0], size: [2.0, .16, 2.0], r: .05, c: 'dark', rough: .45 },
      { s: 'box', at: [0, .22, 0], size: [1.25, .12, 1.25], r: .04, c: 'accent', rough: .22, metal: .8 }] },
    chair: { view: [32, 14], parts: [
      { s: 'box', at: [0, .86, 0], size: [1.2, .2, 1.1], r: .09, c: 'accent', rough: .85 },
      { s: 'box', at: [0, 1.5, -.5], rot: [-10, 0, 0], size: [1.2, 1.15, .18], r: .09, c: 'accent', rough: .85 },
      { s: 'cyl', at: [-.5, .4, .45], r: .045, h: .8, e: .02, c: 'metal', rough: .25, metal: 1 },
      { s: 'cyl', at: [.5, .4, .45], r: .045, h: .8, e: .02, c: 'metal', rough: .25, metal: 1 },
      { s: 'cyl', at: [-.5, .4, -.45], r: .045, h: .8, e: .02, c: 'metal', rough: .25, metal: 1 },
      { s: 'cyl', at: [.5, .4, -.45], r: .045, h: .8, e: .02, c: 'metal', rough: .25, metal: 1 }] },
    forms: { view: [26, 14], parts: [
      { s: 'ball', at: [-.95, .55, .2], r: .55, c: 'accent', rough: .25 },
      { s: 'cyl', at: [.35, .8, -.35], r: .5, h: 1.6, e: .08, c: 'second', rough: .5 },
      { s: 'box', at: [1.15, .38, .45], rot: [0, 28, 0], size: [.76, .76, .76], r: .12, c: 'accent', rough: .55 },
      { s: 'torus', at: [.1, .16, .85], rot: [90, 0, 0], r: .3, t: .13, c: 'metal', rough: .2, metal: 1 }] }
  };

  var f = function (n) { n = +n; var s = n.toFixed(4); return s; };
  var v3 = function (a) { return 'vec3(' + f(a[0]) + ',' + f(a[1]) + ',' + f(a[2]) + ')'; };
  var probe = document.createElement('canvas'); probe.width = probe.height = 1;
  var pctx = probe.getContext('2d', { willReadFrequently: true });
  function rgb(css) { // any CSS colour -> linear RGB
    pctx.clearRect(0, 0, 1, 1); pctx.fillStyle = '#888'; pctx.fillStyle = css; pctx.fillRect(0, 0, 1, 1);
    var d = pctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]].map(function (x) { return Math.pow(x / 255, 2.2); });
  }
  function resolve(el, value) { // resolves var(), color-mix(), oklch() through the DOM
    var t = document.createElement('i'); t.style.cssText = 'display:none;color:' + value; el.parentNode.insertBefore(t, el);
    var c = getComputedStyle(t).color; t.remove(); return c;
  }
  function mat3(rot) { // inverse rotation (transpose) as GLSL mat3
    var r = (rot || [0, 0, 0]).map(function (d) { return d * Math.PI / 180; }), cx = Math.cos(r[0]), sx = Math.sin(r[0]), cy = Math.cos(r[1]), sy = Math.sin(r[1]), cz = Math.cos(r[2]), sz = Math.sin(r[2]);
    var m = [cy * cz, cz * sx * sy - cx * sz, cx * cz * sy + sx * sz, cy * sz, cx * cz + sx * sy * sz, cx * sy * sz - cz * sx, -sy, cy * sx, cx * cy];
    return 'mat3(' + m.map(f).join(',') + ')';
  }
  function sdf(p) {
    if (p.s === 'bend') return 'sdBend(p,' + v3(p.from) + ',' + v3(p.via) + ',' + v3(p.to) + ',' + f(p.r) + ')';
    var q = p.rot ? '(' + mat3(p.rot) + '*(p-' + v3(p.at) + '))' : '(p-' + v3(p.at) + ')';
    if (p.s === 'box') return 'sdBox(' + q + ',' + v3(p.size.map(function (x) { return x / 2; })) + ',' + f(p.r || .02) + ')';
    if (p.s === 'cyl') return 'sdCyl(' + q + ',' + f(p.r) + ',' + f(p.h / 2) + ',' + f(p.e || .02) + ')';
    if (p.s === 'ball') return '(length(' + q + ')-' + f(p.r) + ')';
    if (p.s === 'pill') return 'sdPill(' + q + ',' + f(p.r) + ',' + f(p.h / 2) + ')';
    if (p.s === 'torus') return 'sdTorus(' + q + ',' + f(p.r) + ',' + f(p.t) + ')';
    return 'sdCone(' + q + ',' + f(p.r1) + ',' + f(p.r2) + ',' + f(p.h / 2) + ',' + f(p.e || .02) + ')';
  }
  var HEAD = 'precision highp float;uniform vec2 R;uniform vec4 V;uniform vec3 T;uniform float S;uniform vec3 W;uniform float E;' +
    'float sdBox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}' +
    'float sdCyl(vec3 p,float r,float h,float e){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}' +
    'float sdPill(vec3 p,float r,float h){p.y-=clamp(p.y,-h+r,h-r);return length(p)-r;}' +
    'float dt2(vec3 v){return dot(v,v);}float sdBend(vec3 p,vec3 A,vec3 B,vec3 C,float r){vec3 a=B-A,b=A-2.*B+C,c=a*2.,d=A-p;float kk=1./max(dot(b,b),1e-5),kx=kk*dot(a,b),ky=kk*(2.*dot(a,a)+dot(d,b))/3.,kz=kk*dot(d,a),P=ky-kx*kx,p3=P*P*P,q=kx*(2.*kx*kx-3.*ky)+kz,h=q*q+4.*p3,res;if(h>=0.){h=sqrt(h);vec2 x=(vec2(h,-h)-q)/2.;vec2 uv=sign(x)*pow(abs(x),vec2(1./3.));float t=clamp(uv.x+uv.y-kx,0.,1.);res=dt2(d+(c+b*t)*t);}else{float z=sqrt(-P),v=acos(q/(P*z*2.))/3.,m=cos(v),n=sin(v)*1.732050808;vec2 t=clamp(vec2(m+m,-n-m)*z-kx,0.,1.);res=min(dt2(d+(c+b*t.x)*t.x),dt2(d+(c+b*t.y)*t.y));}return sqrt(res)-r;}float sdTorus(vec3 p,float r,float t){return length(vec2(length(p.xy)-r,p.z))-t;}' +
    'float sdCone(vec3 p,float a,float b,float h,float e){float k=clamp((p.y+h)/(2.*h),0.,1.);float r=mix(a,b,k);float s=2.*h/sqrt(4.*h*h+(a-b)*(a-b));vec2 d=vec2((length(p.xz)-r)*s,abs(p.y)-h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}';
  function shader(parts, mats) {
    var dist = 'float d=1e3;', id = 'float d=1e3,e;float m=0.;';
    parts.forEach(function (p, i) {
      if (p.cut) { dist += 'd=max(d,-' + sdf(p) + ');'; id += 'e=-' + sdf(p) + ';if(e>d){d=e;m=' + f(i) + ';}'; }
      else { dist += 'd=min(d,' + sdf(p) + ');'; id += 'e=' + sdf(p) + ';if(e<d){d=e;m=' + f(i) + ';}'; }
    });
    var pick = mats.map(function (m, i) { return 'if(m<' + f(i + .5) + '){c=' + v3(m.rgb) + ';q=vec4(' + [m.rough, m.metal, m.glow, m.glass].map(f).join(',') + ');return;}'; }).join('');
    return HEAD + 'float map(vec3 p){' + dist + 'return d;}float mid(vec3 p){' + id + 'return m;}' +
      'void mat(float m,out vec3 c,out vec4 q){c=vec3(.5);q=vec4(.5,0.,0.,0.);' + pick + '}' +
      'vec3 nrm(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}' +
      'float hit(vec3 o,vec3 d,float t,float far){for(int i=0;i<110;i++){float h=map(o+d*t);if(h<.0006*t)return t;t+=h*.9;if(t>far)break;}return -1.;}' +
      'float soft(vec3 o,vec3 d,float k){float r=1.,t=.02;for(int i=0;i<36;i++){float h=map(o+d*t);r=min(r,k*h/t);t+=clamp(h,.025,.22);if(r<.004||t>6.)break;}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}' +
      'float occ(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<6;i++){float h=.05*float(i)*float(i)*.5;o+=(h-map(p+n*h))*s;s*=.62;}return clamp(1.-1.5*o,0.,1.);}' +
      'float pane(float x,float w,float s){return smoothstep(-w-s,-w+s,x)*(1.-smoothstep(w-s,w+s,x));}' +
      // the studio: a big overhead soft box, a tall strip on each side, a white floor sweep, darkness behind the camera
      'vec3 env(vec3 d,float r){float s=.03+r*.55;float top=pane(d.x,.62,s)*pane(d.z-.1,.6,s)*smoothstep(.1-s,.35+s,d.y);' +
      'float a=atan(d.x,d.z);float L=pane(a+1.15,.24,s)*pane(d.y-.18,.62,s);float Rr=pane(a-1.75,.13,s)*pane(d.y-.1,.75,s);' +
      'float flo=smoothstep(.12+s,-.35-s,d.y);float amb=mix(.14,.42,smoothstep(-.4,.9,d.y));float k=1.-.45*r;' +
      'return vec3(amb*amb*1.6)*S+vec3(1.,.99,.97)*top*2.5*k+vec3(.98,.99,1.)*L*2.1*k+vec3(1.)*Rr*1.6*k+W*flo*.55;}' +
      'vec3 shade(vec3 p,vec3 v,out float glow){vec3 n=nrm(p);vec3 c;vec4 q;mat(mid(p),c,q);glow=q.z;if(q.z>.5){float f=max(dot(n,-v),0.);return mix(c*1.1,vec3(1.35,1.25,1.05),.55+.45*f);}' +
      'vec3 l=normalize(vec3(-.55,.95,.62));float sh=soft(p+n*.004,l,7.);float ao=occ(p,n);float nl=max(dot(n,l),0.);' +
      'float hemi=.5+.5*n.y;vec3 dif=c*(vec3(1.95)*nl*nl*sh+vec3(.5)*nl*sh+mix(W*.2,vec3(.46)*S,hemi*hemi)*ao+.3*pow(max(dot(n,normalize(vec3(.95,.2,.05))),0.),2.)*ao);' +
      'vec3 r=reflect(v,n);float nv=max(dot(n,-v),0.);float fr=pow(1.-nv,5.);vec3 f0=mix(vec3(mix(.1,.03,smoothstep(.15,.8,q.x))),c,q.y);vec3 F=f0+(max(vec3(1.-q.x),f0)-f0)*fr;' +
      'float ro=mix(.35,1.,smoothstep(0.,.5,map(p+r*.5)));vec3 spec=env(r,q.x)*F*mix(ao,1.,.4)*ro;' +
      'if(q.w>.5){return vec3(.006,.008,.012)+env(r,.02)*(.06+.7*fr)+c*.35*pow(max(dot(refract(v,n,.68),normalize(vec3(.3,-.5,-.8))),0.),6.);}' +
      'return dif*(1.-q.y*.92)+spec*(1.-.35*q.x);}' +
      'vec3 tone(vec3 c){c=c*(1.+c*.12)/(1.+c*.42);return pow(clamp(c,0.,1.),vec3(1./2.2));}' +
      'vec4 px(vec2 J){vec2 u=((gl_FragCoord.xy+J)*2.-R)/min(R.x,R.y);float cy=cos(V.x),sy=sin(V.x),cp=cos(V.y),sp=sin(V.y);' +
      'vec3 fw=-vec3(sy*cp,sp,cy*cp);vec3 rt=vec3(cy,0.,-sy);vec3 up=cross(rt,fw);vec3 o=T-fw*V.z;vec3 d=normalize(fw*V.w+rt*u.x+up*u.y);' +
      'float near=max(V.z-5.,.05);float t=hit(o,d,near,V.z+6.);float tf=d.y<-.001?-o.y/d.y:-1.;' +
      'vec3 bg=vec3(0.);float a=0.;' +
      // the floor: contact shadow plus a wide soft shadow
      'if(tf>0.){vec3 p=o+d*tf;float dd=map(p+vec3(0.,.02,0.));float con=1.-smoothstep(0.,.34,dd);vec3 l=normalize(vec3(-.55,.95,.62));float sh=1.-soft(p+vec3(0.,.012,0.),l,3.2);' +
      'vec2 eg=smoothstep(vec2(0.),vec2(.16),min(gl_FragCoord.xy,R-gl_FragCoord.xy)/R);float far=(1.-smoothstep(E*.8,E*2.1,length(p.xz-T.xz)))*eg.x*eg.y;a=clamp(sh*.085+con*con*.34,0.,.46)*far;' +
      '#ifdef SET\nfloat lit=.42+.85*exp(-dot(u-vec2(-.2,.1),u-vec2(-.2,.1))*.55);bg=W*lit*(1.-a*1.15);\nvec3 rr=reflect(d,vec3(0.,1.,0.));float t2=hit(p+vec3(0.,.004,0.),rr,.02,4.);if(t2>0.){float g;bg+=shade(p+rr*t2,rr,g)*.10*exp(-t2*1.4);}\n#endif\n' +
      '}\n#ifdef SET\nelse{bg=W*(.42+.85*exp(-dot(u-vec2(-.2,.1),u-vec2(-.2,.1))*.55));}\n#endif\n' +
      'if(t>0.&&(tf<0.||t<tf+.02)){float g;vec3 c=shade(o+d*t,d,g);return vec4(tone(c),1.);}' +
      '#ifdef SET\nif(S<.5){vec2 v=gl_FragCoord.xy/R;vec2 q=smoothstep(vec2(0.),vec2(.22),min(v,1.-v));bg*=q.x*q.y;}\nreturn vec4(tone(bg),1.);\n#else\nreturn vec4(0.,0.,0.,a);\n#endif\n}' +
      // four samples per pixel averaged in float, plus half a level of noise: clean edges, no banding
      'void main(){vec4 s=vec4(0.);vec2 j[4];j[0]=vec2(-.375,-.125);j[1]=vec2(.125,-.375);j[2]=vec2(.375,.125);j[3]=vec2(-.125,.375);for(int i=0;i<4;i++){vec4 c=px(j[i]);s+=vec4(c.rgb*c.a,c.a);}s*=.25;' +
      'float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 c=s.a>.001?s.rgb/s.a:vec3(0.);gl_FragColor=vec4(c+n*(c.r+c.g+c.b>0.?1.6/255.:0.),s.a+(s.a<.99&&s.a>.004?n/255.:0.));}';
  }
  // Preprocessor lines must start on their own line.
  var tidy = function (s) { return s.replace(/;#ifdef/g, ';\n#ifdef').replace(/\}#ifdef/g, '}\n#ifdef'); };

  var gl, glc;
  function context() {
    if (gl && !gl.isContextLost()) return gl;
    glc = document.createElement('canvas');
    gl = glc.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: true });
    return gl;
  }
  var NAMED = { dark: ['#17181b', .35, 0], light: ['#f7f7f8', .2, 0], metal: ['#c9cbd0', .25, 1], glass: ['#5b7fd6', .05, 0], glow: ['#ffe9c4', 0, 0] };
  function render(cv) {
    var g = context(); if (!g) return fallback(cv);
    var obj = presets[cv.dataset.object] || presets.forms;
    var A = rgb(resolve(cv, cv.dataset.color || 'var(--accent)')), B = rgb(resolve(cv, cv.dataset.color2 || '#e9e7e3'));
    var mats = obj.parts.map(function (p) {
      var n = NAMED[p.c], c = p.c === 'accent' || !p.c ? A : p.c === 'second' ? B : rgb(n ? n[0] : p.c);
      return { rgb: c, rough: p.rough != null ? p.rough : n ? n[1] : .4, metal: p.metal != null ? p.metal : n ? n[2] : 0, glow: p.c === 'glow' ? 1 : 0, glass: p.c === 'glass' ? 1 : 0 };
    });
    // bounds -> framing
    var lo = [9, 0, 9], hi = [-9, 0, -9];
    obj.parts.forEach(function (p) {
      if (p.cut) return;
      if (p.s === 'bend') { [p.from, p.via.map(function (x, k) { return x * .5 + (p.from[k] + p.to[k]) * .25; }), p.to].forEach(function (q) { for (var k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], q[k] - p.r); hi[k] = Math.max(hi[k], q[k] + p.r); } }); return; }
      var e = p.s === 'box' ? p.size.map(function (x) { return x / 2; }) : p.s === 'ball' ? [p.r, p.r, p.r] : p.s === 'torus' ? [p.r + p.t, p.r + p.t, p.r + p.t] : [Math.max(p.r || 0, p.r1 || 0, p.r2 || 0), p.h / 2, Math.max(p.r || 0, p.r1 || 0, p.r2 || 0)];
      if (p.rot) { var m = Math.max(e[0], e[1], e[2]) * .92; e = [m, m, m]; }
      for (var k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p.at[k] - e[k]); hi[k] = Math.max(hi[k], p.at[k] + e[k]); }
    });
    var set = cv.dataset.set || 'none'; if (set === 'light' && !cv.dataset.wall) set = 'none'; // the light set is the flat #f5f5f7 ground from stage.css
    var view = (cv.dataset.view ? cv.dataset.view.split(',') : obj.view || [24, 12]).map(Number), pan = (cv.dataset.pan || '0,0').split(',').map(Number);
    var W = cv.clientWidth || cv.width || 600, H = cv.clientHeight || cv.height || 600, ss = Math.min(Math.max(1, window.devicePixelRatio || 1), 1.5, 1900 / Math.max(W, H));
    var w = Math.round(W * ss), h = Math.round(H * ss);
    var hw = Math.max(hi[0] - lo[0], hi[2] - lo[2]) / 2, hh = (hi[1] - lo[1]) / 2, m = Math.min(W, H);
    var tilt = Math.abs(view[1]) * Math.PI / 180, vh = hh * Math.cos(tilt) + hw * Math.sin(tilt);
    var need = Math.max(vh * 1.2 * m / H, hw * 1.24 * m / W) / (+cv.dataset.zoom || 1);
    var D = 9, foc = D / need;
    var fs = tidy(shader(obj.parts, mats)); if (set !== 'none') fs = '#define SET 1\n' + fs;
    var mk = function (t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error('studio.js: ' + g.getShaderInfoLog(o)); return o; };
    var pr = g.createProgram(); g.attachShader(pr, mk(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); g.attachShader(pr, mk(g.FRAGMENT_SHADER, fs)); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return fallback(cv);
    glc.width = w; glc.height = h; g.viewport(0, 0, w, h); g.useProgram(pr);
    var bf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, bf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(pr, 'a'), 2, g.FLOAT, false, 0, 0);
    var U = function (n) { return g.getUniformLocation(pr, n); };
    var wall = set === 'dark' ? [.006, .006, .008] : set === 'accent' ? A.map(function (x) { return x * .8 + .02; }) : [.82, .82, .84];
    if (cv.dataset.wall) wall = rgb(resolve(cv, cv.dataset.wall));
    g.uniform2f(U('R'), w, h); g.uniform4f(U('V'), view[0] * Math.PI / 180, view[1] * Math.PI / 180, D, foc);
    g.uniform3f(U('T'), (lo[0] + hi[0]) / 2 + pan[0], hh + pan[1] + (+cv.dataset.air || 0) * need * H / m, (lo[2] + hi[2]) / 2); g.uniform1f(U('S'), set === 'dark' ? .3 : 1); g.uniform3f(U('W'), wall[0], wall[1], wall[2]);
    g.uniform1f(U('E'), Math.max(hw, .5)); 
    g.enable(g.SCISSOR_TEST); g.clearColor(0, 0, 0, 0);
    for (var y = 0; y < h; y += 128) { g.scissor(0, y, w, 128); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); }
    g.disable(g.SCISSOR_TEST);
    cv.width = w; cv.height = h; cv.getContext('2d').drawImage(glc, 0, 0);
    g.deleteProgram(pr); g.deleteBuffer(bf); cv.dataset.done = '1';
  }
  function fallback(cv) { cv.classList.add('studio-flat'); cv.dataset.done = '1'; }

  function start() {
    var list = [].slice.call(document.querySelectorAll('canvas.studio:not([data-done])'));
    list.forEach(function (cv) { if (!cv.getAttribute('role')) cv.setAttribute('role', 'img'); });
    // Visible ones first, then the rest one at a time while the page is idle. STUDIO.ready resolves when all are drawn.
    var left = list.length, done; window.STUDIO.ready = new Promise(function (r) { done = r; }); if (!left) return done();
    function one(cv) { if (cv.dataset.done) return; try { render(cv); } catch (e) { fallback(cv); } if (!--left) done(); }
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 60); };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); one(e.target); } }); }, { rootMargin: '600px 600px' });
      list.forEach(function (cv) { io.observe(cv); });
    }
    var i = 0; (function next() { idle(function () { while (i < list.length && list[i].dataset.done) i++; if (i < list.length) { one(list[i++]); next(); } }); })();
  }
  window.STUDIO = { presets: presets, define: function (name, obj) { presets[name] = obj; }, render: render, start: start };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
