import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const lerp = THREE.MathUtils.lerp;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x7197ad);
scene.fog = new THREE.Fog(0x7197ad, 48, 132);
const camera = new THREE.PerspectiveCamera(54, innerWidth / innerHeight, .1, 220);
const renderer = new THREE.WebGLRenderer({ canvas: $('game'), antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
scene.add(new THREE.HemisphereLight(0xc9f0ff, 0x254735, 2.15));
const sun = new THREE.DirectionalLight(0xfff0cf, 3.2);
sun.position.set(-24, 42, 18);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -48; sun.shadow.camera.right = 48; sun.shadow.camera.top = 48; sun.shadow.camera.bottom = -48;
scene.add(sun);
const fill = new THREE.DirectionalLight(0x56bfff, 1.3); fill.position.set(12, 12, -30); scene.add(fill);
const mat = (color, roughness=.8, metalness=0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const fieldMat = mat(0x237847, .97), stripeMats = [mat(0x2d8d51), mat(0x277f49)];
const whiteLine = mat(0xd7f0db, .7), darkMat = mat(0x12202b, .9), netMat = new THREE.MeshBasicMaterial({ color:0xd9f4f4, wireframe:true, transparent:true, opacity:.28 });
const field = new THREE.Mesh(new THREE.PlaneGeometry(60, 94), fieldMat); field.rotation.x = -Math.PI/2; field.position.y = -.03; field.receiveShadow = true; scene.add(field);
// Alternating mow bands, painted field markings, and goal frames.
for(let i=0;i<8;i++){const band=new THREE.Mesh(new THREE.PlaneGeometry(60,11.75),stripeMats[i%2]);band.rotation.x=-Math.PI/2;band.position.set(0,.002,-41.125+i*11.75);scene.add(band);}
function line(x,z,w,d,y=.015){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.025,d),whiteLine);m.position.set(x,y,z);scene.add(m);return m;}
line(0,-47,60,.18);line(0,47,60,.18);line(-30,0,.18,94);line(30,0,.18,94);line(0,0,60,.16);
function ring(radius,tube,x,z){const g=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,8,72),whiteLine);g.rotation.x=Math.PI/2;g.position.set(x,.03,z);scene.add(g);return g;}
ring(9.15,.095,0,0);new THREE.Mesh(new THREE.CircleGeometry(.17,16),whiteLine).position.set(0,.04,0);
for(const side of [-1,1]){const goalZ=side*46.5;line(0,side*35,24,.13);line(-12,side*39,.13,8);line(12,side*39,.13,8);line(0,side*43,12,.13);
 const front=side*47.25, back=side*50.7;const postM=mat(0xf1fbff,.34,.2);
 const postGeo=new THREE.CylinderGeometry(.13,.13,3.2,12);
 for(const x of [-5.5,5.5]){const p=new THREE.Mesh(postGeo,postM);p.position.set(x,1.58,front);p.castShadow=true;scene.add(p);const b=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,11,12),postM);b.rotation.z=Math.PI/2;b.position.set(0,3.13,front);b.castShadow=true;scene.add(b);}
 const net=new THREE.Mesh(new THREE.BoxGeometry(11,3,3.4),netMat);net.position.set(0,1.55,(front+back)/2);scene.add(net);
 for(let x=-5;x<=5;x+=1)line(x,goalZ,.025,3,.02);
}
// Tiered stadium, floodlights, and a subtle graphic halo make the small field feel monumental.
const standMats=[mat(0x263e50),mat(0x334f60),mat(0x182b3a)];
for(const side of [-1,1]){
 for(let row=0;row<5;row++){const z=side*(52+row*2.15);const slab=new THREE.Mesh(new THREE.BoxGeometry(72,.9,2.1),standMats[row%3]);slab.position.set(0,1.4+row*.68,z);slab.receiveShadow=true;scene.add(slab);}
 const roof=new THREE.Mesh(new THREE.BoxGeometry(73,.42,3.2),mat(0x102231,.4,.35));roof.position.set(0,5.6,side*63);scene.add(roof);
 for(let x=-27;x<=27;x+=9){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.15,.23,10,8),darkMat);pole.position.set(x,5.1,side*57);scene.add(pole);const lamp=new THREE.PointLight(0xa6eaff,38,35,2);lamp.position.set(x,10.5,side*56);scene.add(lamp);const cap=new THREE.Mesh(new THREE.BoxGeometry(2.4,.28,.8),mat(0xc2f4ff,.25,.3));cap.position.copy(lamp.position);scene.add(cap);}
}
for(const side of [-1,1]){for(const x of [-34,34]){const wall=new THREE.Mesh(new THREE.BoxGeometry(2,7,112),mat(0x192d3d));wall.position.set(x,2,0);scene.add(wall);}}
const crowdGeo=new THREE.SphereGeometry(.09,5,4);const crowdMats=[0x4abde0,0xe6f3f4,0xf5b54d,0xe94e67,0x8292e9].map(c=>new THREE.MeshBasicMaterial({color:c}));
for(let i=0;i<540;i++){const s=new THREE.Mesh(crowdGeo,crowdMats[i%crowdMats.length]);s.position.set((Math.random()-.5)*68,1.1+Math.random()*3.2,(Math.random()<.5?-1:1)*(52+Math.random()*10));scene.add(s);}
// Character rigs use articulated limbs so movement visibly responds to speed.
const playerSpecs=[
 {name:'YOICHI ISAGI',number:'11',team:'blue',color:0x138ddd,hair:0x1b355e,pos:[0,0,20],controlled:true},
 {name:'SEISHIRO NAGI',number:'7',team:'blue',color:0x1ca9e8,hair:0xd9e6ed,pos:[-10,0,8]},
 {name:'SHOEI BAROU',number:'9',team:'blue',color:0x0872b9,hair:0x171b28,pos:[11,0,12]},
 {name:'HYOMA CHIGIRI',number:'4',team:'blue',color:0x27a6dd,hair:0xd44868,pos:[-16,0,26]},
 {name:'RIN ITOSHI',number:'10',team:'red',color:0xd6495f,hair:0x1a665f,pos:[0,0,-22],rival:true},
 {name:'MEGURU BACHIRA',number:'8',team:'red',color:0xc73850,hair:0xf2d13d,pos:[-12,0,-11]},
 {name:'AOSHI TOKIMITSU',number:'6',team:'red',color:0xaa304d,hair:0x665089,pos:[14,0,-12]},
 {name:'EITA OTOYA',number:'2',team:'red',color:0xe75c64,hair:0x202a32,pos:[19,0,-26]}
];
const players=[];
function makePlayer(spec,index){
 const group=new THREE.Group();group.position.set(...spec.pos);scene.add(group);
 const shirt=mat(spec.color,.66), shorts=mat(spec.team==='blue'?0x102b49:0x401c2c,.82), skin=mat(0xe4b99e), hair=mat(spec.hair,.72), boot=mat(0x101822,.48), trim=mat(spec.team==='blue'?0x84edff:0xff9aa7,.55,.18);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.48,4,8),shirt);torso.position.y=1.13;torso.castShadow=true;group.add(torso);
 const stripe=new THREE.Mesh(new THREE.BoxGeometry(.12,.66,.025),trim);stripe.position.set(.13,1.16,.33);group.add(stripe);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.235,12,10),skin);head.position.set(0,1.82,-.015);head.castShadow=true;group.add(head);
 const hairCap=new THREE.Mesh(new THREE.SphereGeometry(.25,10,8,0,Math.PI*2,0,Math.PI*.57),hair);hairCap.position.set(0,1.88,-.025);group.add(hairCap);
 for(let h=0;h<4;h++){const spike=new THREE.Mesh(new THREE.ConeGeometry(.09,.28,5),hair);spike.position.set((h-1.5)*.11,2.04,-.04);spike.rotation.z=(h-1.5)*.28;group.add(spike);}
 const limbs=[];
 for(const side of [-1,1]){
  const leg=new THREE.Group();leg.position.set(side*.16,.82,0);group.add(leg);const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.38,3,6),shorts);thigh.position.y=-.28;leg.add(thigh);const shoe=new THREE.Mesh(new THREE.BoxGeometry(.18,.12,.34),boot);shoe.position.set(0,-.52,-.1);leg.add(shoe);limbs.push(leg);
  const arm=new THREE.Group();arm.position.set(side*.39,1.35,0);group.add(arm);const armMesh=new THREE.Mesh(new THREE.CapsuleGeometry(.085,.35,3,6),shirt);armMesh.position.y=-.23;arm.add(armMesh);const hand=new THREE.Mesh(new THREE.SphereGeometry(.09,7,6),skin);hand.position.y=-.48;arm.add(hand);limbs.push(arm);
 }
 const numberCanvas=document.createElement('canvas');numberCanvas.width=128;numberCanvas.height=128;const ctx=numberCanvas.getContext('2d');ctx.fillStyle=spec.team==='blue'?'#d8fbff':'#ffe3e8';ctx.font='900 74px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(spec.number,64,67);
 const numTex=new THREE.CanvasTexture(numberCanvas);const num=new THREE.Mesh(new THREE.PlaneGeometry(.24,.24),new THREE.MeshBasicMaterial({map:numTex,transparent:true,side:THREE.DoubleSide}));num.position.set(0,1.18,.36);group.add(num);
 const shadow=new THREE.Mesh(new THREE.CircleGeometry(.55,20),new THREE.MeshBasicMaterial({color:0x03110b,transparent:true,opacity:.22,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.018;group.add(shadow);
 const marker=new THREE.Mesh(new THREE.ConeGeometry(.11,.2,3),new THREE.MeshBasicMaterial({color:0x71efff,emissive:0x129dff}));marker.rotation.x=Math.PI;marker.position.y=2.28;marker.visible=!!spec.controlled;group.add(marker);
 return { ...spec,group,limbs,marker,velocity:new THREE.Vector3(),home:new THREE.Vector3(...spec.pos),speed:0,runPhase:Math.random()*6,actionTimer:0,index };
}
playerSpecs.forEach((s,i)=>players.push(makePlayer(s,i)));
const hero=players[0],teammates=players.filter(p=>p.team==='blue'&&!p.controlled),opponents=players.filter(p=>p.team==='red'),rin=players.find(p=>p.rival);
// Match ball, panel stitches, motion trail.
const ballGroup=new THREE.Group();scene.add(ballGroup);const ball=new THREE.Mesh(new THREE.SphereGeometry(.31,20,16),mat(0xf4f3e8,.42));ball.castShadow=true;ballGroup.add(ball);
for(let i=0;i<6;i++){const patch=new THREE.Mesh(new THREE.SphereGeometry(.316,8,6),mat(0x17202a,.72));patch.scale.set(.42,.28,.12);const a=i*Math.PI/3;patch.position.set(Math.cos(a)*.19,Math.sin(a)*.19,((i%2)*2-1)*.19);patch.rotation.z=a;ballGroup.add(patch);}
const trail=new THREE.Mesh(new THREE.ConeGeometry(.15,1.25,8),new THREE.MeshBasicMaterial({color:0x63eaff,transparent:true,opacity:.48}));trail.visible=false;scene.add(trail);
const ballState={owner:hero,velocity:new THREE.Vector3(),height:0,air:0};ballGroup.position.set(hero.group.position.x,.32,hero.group.position.z-.8);
// Stadium atmosphere and goal glows.
for(const side of [-1,1]){const glow=new THREE.PointLight(side===-1?0x45eaff:0xff536c,28,30,2);glow.position.set(0,2,side*47);scene.add(glow);}

const state={started:false,paused:false,ended:false,home:0,away:0,time:0,meta:0,metaCooldown:0,dash:0,shotCharge:0,shootHeld:false,goalTimer:0,goalFlash:false,toastTimer:0,shake:0,lastTouch:performance.now()};
const input={x:0,y:0,sprint:false,keys:Object.create(null)};
const clock=new THREE.Clock();
const tempV=new THREE.Vector3(),tempW=new THREE.Vector3();
const goalLines=[];
for(const side of [-1,1]){const g=new THREE.Mesh(new THREE.TorusGeometry(5.5,.09,6,56),new THREE.MeshBasicMaterial({color:side<0?0x56eaff:0xff647c,transparent:true,opacity:.35}));g.rotation.x=Math.PI/2;g.position.set(0,.15,side*47);scene.add(g);goalLines.push(g);}
const visionGroup=new THREE.Group();scene.add(visionGroup);
for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1+i*.7,.018,5,48),new THREE.MeshBasicMaterial({color:0x42eaff,transparent:true,opacity:.65}));r.rotation.x=Math.PI/2;r.position.y=.12+i*.02;visionGroup.add(r);}
visionGroup.visible=false;
function toast(text){const el=$('toast');el.textContent=text;el.classList.add('active');state.toastTimer=1.6;}
function showAbility(title,copy='EL CAMPO ES TUYO',duration=1.8){$('ability-title').textContent=title;$('ability-copy').textContent=copy;$('ability-banner').classList.add('active');setTimeout(()=>$('ability-banner').classList.remove('active'),duration*1000);}
function activateMeta(){if(!state.started||state.paused||state.ended)return;if(state.metaCooldown>0){toast(`META VISIÓN ENFRIANDO · ${Math.ceil(state.metaCooldown)}s`);return;}state.meta=7;state.metaCooldown=19;visionGroup.visible=true;showAbility('META VISION','EL FUTURO SE ABRE ANTE TI',2.4);$('player-state').textContent='META VISIÓN · CAMPO REVELADO';for(const p of players){if(p.team==='red')p.marker.visible=true;} }
function setPossession(p){ballState.owner=p;ballState.velocity.set(0,0,0);ballState.air=0;if(p===hero){$('player-state').textContent=state.meta?'META VISIÓN · EN POSESIÓN':'POSESIÓN · YOICHI ISAGI';}else if(p?.team==='red'){$('player-state').textContent='PRESIONA PARA RECUPERAR';}}
function resetKickoff(){ballState.owner=hero;ballState.velocity.set(0,0,0);ballState.height=0;ballState.air=0;hero.group.position.set(0,0,20);hero.velocity.set(0,0,0);ballGroup.position.set(0,.32,19.1);players.forEach((p,i)=>{if(!p.controlled){p.group.position.copy(p.home);p.velocity.set(0,0,0);}});state.goalTimer=0;state.goalFlash=false;}
function scoreGoal(team,scorer){if(state.goalFlash||state.ended)return;state.goalFlash=true;state.goalTimer=2.65;state.shake=.7;state[team==='blue'?'home':'away']++;$('score-home').textContent=state.home;$('score-away').textContent=state.away;
 const own=team==='blue';$('goal-title').textContent=own?'¡GOOOL!':'GOL DE RIN';$('goal-copy').textContent=own?(scorer?.rival?'DISPARO PERFECTO':'LECTURA PERFECTA'):'RIN ANTICIPÓ LA JUGADA';$('goal-flash').classList.remove('active');void $('goal-flash').offsetWidth;$('goal-flash').classList.add('active');showAbility(own?'EGO DESATADO':'RIN ITOSHI','EL PRIMERO EN LLEGAR A 5 GANA',2.2);
 if(state.home>=5||state.away>=5){state.ended=true;setTimeout(()=>{const win=state.home>=5;$('end-heading').innerHTML=win?'EL EGO<br><span>PREVALECE.</span>':'EL CAMPO<br><span>NO PERDONA.</span>';$('end-message').textContent=win?'Isagi encontró el espacio que nadie más podía ver.':'Rin leyó cada movimiento. Vuelve y cambia el desenlace.';$('final-score').textContent=`${state.home} — ${state.away}`;$('end-screen').classList.remove('hidden');},2500);return;}
 setTimeout(()=>{if(!state.ended)resetKickoff();},2600);
}
function launchShot(power=0.7,kind='DIRECT SHOT'){
 if(!state.started||state.paused||state.ended)return;
 if(ballState.owner!==hero){if(ballState.owner&&ballState.owner.team==='red')trySteal();else toast('¡LLEGA PRIMERO AL BALÓN!');return;}
 const f=clamp(power,.25,1);const stickX=input.x||((input.keys.KeyA||input.keys.ArrowLeft)?-0.18:((input.keys.KeyD||input.keys.ArrowRight)?0.18:0));
 const near=Math.abs(hero.group.position.z+47);const direct=near<30||kind!=='DIRECT SHOT';const speed=17+f*22+(state.meta?4:0);
 const dir=new THREE.Vector3(clamp(stickX*.45,-.48,.48),.04+f*.08,-1).normalize();if(hero.group.position.z< -24)dir.z=.72;
 ballState.owner=null;ballState.velocity.copy(dir.multiplyScalar(speed));ballState.velocity.y=5+f*5;ballState.air=1;ballState.height=.36;ballGroup.position.set(hero.group.position.x,.42,hero.group.position.z-.8);state.shotCharge=0;state.shootHeld=false;$('power-meter').classList.remove('active');
 state.shake=.17;hero.actionTimer=.55;showAbility(kind,direct?'¡REMATE DE PRIMERA!':'¡DISPARO CON POTENCIA!',1.25);
 $('player-state').textContent='DISPARO · BUSCA LA ESCUADRA';
}
function pickPassTarget(long=false){const candidates=teammates.map(p=>({p,dist:p.group.position.distanceTo(hero.group.position),advance:hero.group.position.z-p.group.position.z})).filter(o=>long?o.dist>8:o.dist<26).sort((a,b)=>{const aScore=(a.advance>0?10:0)-a.dist*.2;const bScore=(b.advance>0?10:0)-b.dist*.2;return bScore-aScore;});return candidates[0]?.p||teammates.reduce((a,b)=>a.group.position.distanceTo(hero.group.position)<b.group.position.distanceTo(hero.group.position)?a:b);}
function passBall(long=false){if(!state.started||state.paused||state.ended)return;if(ballState.owner!==hero){toast('RECUPERA EL BALÓN PARA PASAR');trySteal();return;}const target=pickPassTarget(long);const dir=target.group.position.clone().sub(ballGroup.position).setY(0).normalize();ballState.owner=null;ballState.air=long?1:.25;ballState.velocity.copy(dir.multiplyScalar(long?22:14));ballState.velocity.y=long?6:1.6;target.actionTimer=.55;state.dash=0;showAbility(long?'PASE LARGO':'PARED','MOVIMIENTO SIN BALÓN',1.05);$('player-state').textContent=long?'CAMBIO DE FRENTE':'PASE · BUSCA EL ESPACIO';setTimeout(()=>{if(!state.ended&&ballState.owner===null&&ballGroup.position.distanceTo(target.group.position)<3.2)setPossession(target);},500);}
function trySteal(){if(ballState.owner?.team==='red'){const d=hero.group.position.distanceTo(ballState.owner.group.position);if(d<4.2||ballGroup.position.distanceTo(hero.group.position)<3){setPossession(hero);state.dash=.35;toast('¡ROBO LIMPIO!');showAbility('BALÓN RECUPERADO','AHORA ATACA',1.2);}else{state.dash=.4;toast('¡CIERRA LA DISTANCIA!');}}else if(!ballState.owner&&ballGroup.position.distanceTo(hero.group.position)<2.8){setPossession(hero);toast('¡CONTROL DE ISAGI!');}}
function dribble(){if(!state.started||state.paused||state.ended)return;trySteal();if(ballState.owner!==hero){toast('SIN BALÓN · PRESIONA PARA ROBAR');return;}state.dash=.62;hero.actionTimer=.42;const dx=input.x,dy=input.y;if(Math.hypot(dx,dy)>.16){hero.velocity.x+=dx*5;hero.velocity.z+=dy*5;}else hero.velocity.z-=3.5;showAbility('DIRECT DRIBBLE','ROMPE LA LÍNEA DEFENSIVA',.95);}
function special(){if(!state.started||state.paused||state.ended)return;activateMeta();}
function action(name,charge=0.72){if(name==='shoot')launchShot(charge,'DIRECT SHOT');if(name==='pass')passBall(false);if(name==='long')passBall(true);if(name==='dribble')dribble();if(name==='special')special();if(name==='switch'){const mate=pickPassTarget(false);mate.actionTimer=1.4;toast(`${mate.name} · DESMARQUE`);}}

function seek(p,target,speed,dt,accel=8){const delta=target.clone().sub(p.group.position);delta.y=0;if(delta.length()>1.1)delta.setLength(speed);else delta.set(0,0,0);p.velocity.lerp(delta,1-Math.exp(-accel*dt));p.group.position.addScaledVector(p.velocity,dt);p.group.position.x=clamp(p.group.position.x,-27,27);p.group.position.z=clamp(p.group.position.z,-43.5,43.5);}
function updateHero(dt){const p=hero;let x=input.x,z=input.y;
 if(input.keys.KeyA||input.keys.ArrowLeft)x-=1;if(input.keys.KeyD||input.keys.ArrowRight)x+=1;if(input.keys.KeyW||input.keys.ArrowUp)z-=1;if(input.keys.KeyS||input.keys.ArrowDown)z+=1;
 const length=Math.hypot(x,z);if(length>1){x/=length;z/=length;}const moving=length>.08;const sprint=input.sprint||input.keys.ShiftLeft||input.keys.ShiftRight;const speed=(sprint?11.2:7.4)*(state.meta?1.12:1)*(state.dash>0?1.48:1);
 const desired=new THREE.Vector3(x*speed,0,z*speed);p.velocity.x=lerp(p.velocity.x,desired.x,1-Math.exp(-(moving?10:5)*dt));p.velocity.z=lerp(p.velocity.z,desired.z,1-Math.exp(-(moving?10:5)*dt));p.group.position.addScaledVector(p.velocity,dt);p.group.position.x=clamp(p.group.position.x,-27.5,27.5);p.group.position.z=clamp(p.group.position.z,-44,44);
 p.speed=Math.hypot(p.velocity.x,p.velocity.z);if(p.speed>.2)p.group.rotation.y=Math.atan2(p.velocity.x,-p.velocity.z);else if(ballState.owner===p)p.group.rotation.y=lerp(p.group.rotation.y,0,dt*1.6);
 if(input.sprint&&moving&&ballState.owner===p){$('player-state').textContent='SPRINT · ROMPE LA LÍNEA';}else if(ballState.owner===p&&!state.meta&&p.speed<.3){$('player-state').textContent='POSESIÓN · YOICHI ISAGI';}
}
function updateAI(dt){const ballPos=ballGroup.position;
 for(const p of teammates){let target=p.home.clone();target.z-=Math.min(11,Math.max(0,20-hero.group.position.z)*.36);target.x+=Math.sin(state.time*.8+p.index)*2.8;if(p.actionTimer>0){target.set(hero.group.position.x+(Math.random()>.5?6:-6),0,hero.group.position.z-12);p.actionTimer-=dt;}
  if(ballState.owner===p){target.set(p.group.position.x*.3,0,-38);if(Math.abs(p.group.position.z)<23&&Math.random()<dt*.13){ballState.owner=null;ballState.velocity.set(-p.group.position.x*.3,4,-25);}}
  else if(ballState.owner===hero&&p.group.position.distanceTo(hero.group.position)<4){target.z=hero.group.position.z-7;}
  seek(p,target,ballState.owner===p?6.6:4.3,dt,4);animateRig(p,dt);
 }
 for(const p of opponents){let target=p.home.clone();target.x+=Math.sin(state.time*.7+p.index)*2.1;
  if(ballState.owner===hero){const predict=hero.group.position.clone().addScaledVector(hero.velocity,p.rival?.65:.35);target.set(predict.x*.6,0,predict.z+(p.rival?4:6));}
  else if(ballState.owner&&ballState.owner.team==='blue'){target.set(ballPos.x,0,ballPos.z);}
  else if(!ballState.owner){target.set(ballPos.x,0,ballPos.z);}
  else if(ballState.owner===p){target.set(p.group.position.x*.4,0,39);}
  if(p.rival&&ballState.owner===hero){const d=p.group.position.distanceTo(hero.group.position);if(d<7){target.set(hero.group.position.x,0,hero.group.position.z+1);}}
  seek(p,target,p.rival?6.0:4.65,dt,p.rival?7:4);
  if(p.group.position.distanceTo(ballGroup.position)<1.9&&ballState.owner!==p&&!ballState.owner){setPossession(p);}
  if(ballState.owner===hero&&p.group.position.distanceTo(hero.group.position)<1.05&&p.rival){setPossession(p);toast('RIN LEYÓ TU MOVIMIENTO');showAbility('RIN ITOSHI','ANTICIPÓ TU JUGADA',1.2);}
  if(ballState.owner===p&&p.group.position.z>25&&Math.random()<dt*.16){const dir=new THREE.Vector3((Math.random()-.5)*.25,.25,1).normalize();ballState.owner=null;ballState.velocity.copy(dir.multiplyScalar(24));ballState.velocity.y=5;ballState.air=1;}
  animateRig(p,dt);
 }
}
function animateRig(p,dt){p.speed=p.velocity.length();p.runPhase+=dt*(p.speed*.9+1);const stride=Math.min(1,p.speed/5);for(let i=0;i<p.limbs.length;i++){const phase=p.runPhase+(i%2?Math.PI:0);p.limbs[i].rotation.x=Math.sin(phase)*(i<2?.72:.48)*stride;if(i>=2)p.limbs[i].rotation.z=(i%2?1:-1)*.12*stride;}
 p.group.position.y=Math.abs(Math.sin(p.runPhase*2))*.075*stride;if(p.actionTimer>0)p.actionTimer-=dt;}
function updateBall(dt){if(ballState.owner){const o=ballState.owner;const forward=new THREE.Vector3(Math.sin(o.group.rotation.y),0,-Math.cos(o.group.rotation.y));const run=o.speed>.7;const ahead=run?.9:.72;const side=run?Math.sin(state.time*12)*.15:0;ballGroup.position.x=lerp(ballGroup.position.x,o.group.position.x+forward.x*ahead+side,1-Math.exp(-13*dt));ballGroup.position.z=lerp(ballGroup.position.z,o.group.position.z+forward.z*ahead,1-Math.exp(-13*dt));ballState.height=.31+Math.abs(Math.sin(state.time*(run?12:2)))*(run?.17:.025);ballGroup.position.y=ballState.height;
  if(o.team==='blue'&&ballGroup.position.z<-46&&Math.abs(ballGroup.position.x)<5.5)scoreGoal('blue',o);if(o.team==='red'&&ballGroup.position.z>46&&Math.abs(ballGroup.position.x)<5.5)scoreGoal('red',o);
 }else{ballState.velocity.y-=17*dt;ballGroup.position.addScaledVector(ballState.velocity,dt);ballState.height=ballGroup.position.y;if(ballGroup.position.y<.31){ballGroup.position.y=.31;if(ballState.velocity.y< -2)ballState.velocity.y*=-.42;else ballState.velocity.y=0;ballState.velocity.x*=Math.pow(.985,dt*60);ballState.velocity.z*=Math.pow(.985,dt*60);ballState.air=Math.max(0,ballState.air-dt);}
  ballGroup.rotation.x+=ballState.velocity.z*dt*1.7;ballGroup.rotation.z-=ballState.velocity.x*dt*1.7;
  if(ballGroup.position.z<-47||ballGroup.position.z>47){const blueGoal=ballGroup.position.z<-47;if(Math.abs(ballGroup.position.x)<5.5&&ballGroup.position.y<3.4)scoreGoal(blueGoal?'blue':'red',blueGoal?hero:rin);else{ballGroup.position.z=clamp(ballGroup.position.z,-46.5,46.5);ballState.velocity.z*=-.55;}}
  if(ballGroup.position.x<-29||ballGroup.position.x>29){ballGroup.position.x=clamp(ballGroup.position.x,-28.5,28.5);ballState.velocity.x*=-.5;}
  if(ballState.velocity.length()<1.1&&ballGroup.position.y<=.32){ballState.velocity.set(0,0,0);ballState.air=0;}
  if(ballState.air===0){for(const p of players){if(p.group.position.distanceTo(ballGroup.position)<1.55&&Math.abs(p.group.position.y)<.2){if(p===hero||p.team==='blue'&&ballState.owner===null){setPossession(p);break;}if(p.team==='red'&&ballState.owner===null&&Math.random()<dt*2.7){setPossession(p);break;}}}}
 }
 const speed=ballState.velocity.length();trail.visible=!ballState.owner&&speed>15;if(trail.visible){const dir=ballState.velocity.clone().normalize();trail.position.copy(ballGroup.position).addScaledVector(dir,-.8);trail.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);trail.scale.y=clamp(speed/24,.7,1.7);}
}

const stickZone=$('stick-zone'),stickKnob=$('stick-knob');let stickPointer=null;
function moveStick(e){const rect=stickZone.getBoundingClientRect();const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;let dx=(e.clientX-cx)/(rect.width*.36),dy=(e.clientY-cy)/(rect.height*.36);const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}input.x=dx;input.y=dy;stickKnob.style.left=`${50+dx*31}%`;stickKnob.style.top=`${50+dy*31}%`;state.lastTouch=performance.now();}
function releaseStick(){stickPointer=null;input.x=0;input.y=0;stickKnob.style.left='50%';stickKnob.style.top='50%';}
stickZone.addEventListener('pointerdown',e=>{e.preventDefault();stickPointer=e.pointerId;stickZone.setPointerCapture(e.pointerId);moveStick(e);});
stickZone.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer){e.preventDefault();moveStick(e);}});
stickZone.addEventListener('pointerup',e=>{if(e.pointerId===stickPointer)releaseStick();});stickZone.addEventListener('pointercancel',releaseStick);
$('sprint').addEventListener('pointerdown',e=>{e.preventDefault();input.sprint=true;$('sprint').classList.add('active');});
for(const btn of document.querySelectorAll('.action-button')){
 const name=btn.dataset.action;
 btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.classList.add('pressed');state.lastTouch=performance.now();if(name==='shoot'){state.shootHeld=true;state.shotCharge=0;$('power-meter').classList.add('active');}else action(name);});
 const end=()=>{btn.classList.remove('pressed');if(name==='shoot'&&state.shootHeld)launchShot(Math.max(.22,state.shotCharge),'DIRECT SHOT');};
 btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',end);btn.addEventListener('lostpointercapture',end);
}
$('sprint').addEventListener('pointerup',()=>{input.sprint=false;$('sprint').classList.remove('active');});$('sprint').addEventListener('pointercancel',()=>{input.sprint=false;$('sprint').classList.remove('active');});
document.addEventListener('keydown',e=>{input.keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.repeat)return;
 if(e.code==='Space'){state.shootHeld=true;state.shotCharge=0;$('power-meter').classList.add('active');}
 if(e.code==='KeyJ')action('pass');if(e.code==='KeyK')action('long');if(e.code==='KeyL')action('dribble');if(e.code==='KeyE')action('special');if(e.code==='Tab'){e.preventDefault();action('switch');}if(e.code==='Escape'&&state.started&&!state.ended)togglePause();});
document.addEventListener('keyup',e=>{input.keys[e.code]=false;if(e.code==='Space'&&state.shootHeld)launchShot(Math.max(.22,state.shotCharge),'DIRECT SHOT');if(e.code==='ShiftLeft'||e.code==='ShiftRight')input.sprint=false;});
function togglePause(){state.paused=!state.paused;$('pause-screen').classList.toggle('hidden',!state.paused);}
$('start-button').addEventListener('click',()=>{state.started=true;$('start-screen').classList.add('leaving');setTimeout(()=>$('start-screen').classList.add('hidden'),380);clock.start();});
$('resume-button').addEventListener('click',togglePause);
$('restart-button').addEventListener('click',()=>{state.home=state.away=0;state.time=0;state.ended=false;state.paused=false;state.goalFlash=false;state.meta=state.metaCooldown=0;$('score-home').textContent='0';$('score-away').textContent='0';$('end-screen').classList.add('hidden');$('pause-screen').classList.add('hidden');resetKickoff();});
$('again-button').addEventListener('click',()=>{$('end-screen').classList.add('hidden');state.home=state.away=0;state.time=0;state.ended=false;state.meta=state.metaCooldown=0;$('score-home').textContent='0';$('score-away').textContent='0';resetKickoff();});
$('game-shell').addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('blur',()=>{input.sprint=false;releaseStick();if(state.started&&!state.ended&&!state.paused)togglePause();});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));});
function updateCamera(dt){const p=hero.group.position;const targetPos=new THREE.Vector3(p.x*.72,6.1,p.z+10.2);const look=new THREE.Vector3(p.x,1.05,p.z-4.8);if(state.shake>0){targetPos.x+=(Math.random()-.5)*state.shake;targetPos.y+=(Math.random()-.5)*state.shake*.5;state.shake=Math.max(0,state.shake-dt*1.6);}camera.position.lerp(targetPos,1-Math.exp(-3.3*dt));camera.lookAt(look);camera.fov=lerp(camera.fov,state.meta?50:state.shotCharge>.1?57:54,1-Math.exp(-1.7*dt));camera.updateProjectionMatrix();}
function updateHud(dt){if(state.started&&!state.paused&&!state.ended){state.time+=dt;$('clock').textContent=`${String(Math.floor(state.time/60)).padStart(2,'0')}:${String(Math.floor(state.time%60)).padStart(2,'0')}`;}
 if(state.shootHeld){state.shotCharge=clamp(state.shotCharge+dt*.52,0,1);$('power-fill').style.width=`${Math.round(state.shotCharge*100)}%`;}
 if(state.meta>0){state.meta-=dt;if(state.meta<=0){state.meta=0;visionGroup.visible=false;$('player-state').textContent=ballState.owner===hero?'POSESIÓN · YOICHI ISAGI':'LECTURA DE CAMPO · LISTO';for(const p of players)if(p.team==='red')p.marker.visible=false;}}
 state.metaCooldown=Math.max(0,state.metaCooldown-dt);if(state.dash>0)state.dash=Math.max(0,state.dash-dt);if(state.toastTimer>0){state.toastTimer-=dt;if(state.toastTimer<=0)$('toast').classList.remove('active');}
 const pos=hero.group.position;visionGroup.position.set(pos.x,.02,pos.z);visionGroup.scale.setScalar(1+Math.sin(state.time*4)*.08);
}
function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta()||.016,.04);if(state.started&&!state.paused&&!state.ended){updateHud(dt);updateHero(dt);updateAI(dt);updateBall(dt);}
 else{updateHud(0);for(const p of players)animateRig(p,Math.min(dt,.035));}
 for(const g of goalLines)g.material.opacity=.23+Math.sin(performance.now()*.003)*.1;
 ballGroup.rotation.y+=dt*(ballState.owner?1:ballState.velocity.length()*.7);updateCamera(dt);renderer.render(scene,camera);}
// Start on a composed stadium preview; the match begins only after the user gesture.
hero.group.position.set(0,0,20);camera.position.set(0,6.5,31);camera.lookAt(0,1,-1);clock.start();frame();
