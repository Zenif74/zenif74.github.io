(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(t){"@babel/helpers - typeof";return e=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},e(t)}function t(t,n){if(e(t)!=`object`||!t)return t;var r;if(typeof Symbol<`u`&&(r=t[Symbol.toPrimitive])!==void 0){var i=r.call(t,n||`default`);if(e(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(n===`string`?String:Number)(t)}function n(n,r,i){return(r=function(n){var r=t(n,`string`);return e(r)==`symbol`?r:r+``}(r))in n?Object.defineProperty(n,r,{value:i,enumerable:!0,configurable:!0,writable:!0}):n[r]=i,n}var r=[{id:`flamingo`,name:`Flamingo Beach`,line:`The whole town came out to watch`,accent:`#ff4f7b`,accent2:`#ffb21e`,look:{sun:[1,.8,.52],ambient:[.44,.52,.6],horizon:[.5,.7,.86],horizonSun:[1.05,.86,.62],middle:[.07,.42,.95],middleSun:[.16,.52,.96],zenith:[.012,.18,.66],cloudLit:[1.28,.98,.8],cloudShade:[.8,.8,.9],deep:[.002,.105,.165],teal:[.004,.27,.3],glass:[.04,.64,.52],shallow:[.05,.6,.56],propSun:[1.42,1.18,.84],propAmbient:[.42,.44,.54],night:0,aurora:0}},{id:`neon`,name:`Neon Strip`,line:`Night session under the fireworks`,accent:`#ff3fd0`,accent2:`#22e6e0`,look:{sun:[.62,.62,1.05],ambient:[.34,.27,.56],horizon:[.62,.1,.52],horizonSun:[.4,.18,.66],middle:[.13,.05,.36],middleSun:[.13,.1,.44],zenith:[.014,.014,.11],cloudLit:[.62,.24,.66],cloudShade:[.28,.12,.42],deep:[.012,.022,.12],teal:[.03,.07,.3],glass:[.08,.48,.86],shallow:[.42,.07,.44],propSun:[.24,.22,.52],propAmbient:[.38,.22,.56],night:1,aurora:0}},{id:`volcano`,name:`Volcano Cove`,line:`The mountain is awake and so is the village`,accent:`#ff6a2b`,accent2:`#8fe04a`,look:{sun:[1,.7,.36],ambient:[.42,.48,.48],horizon:[.74,.62,.5],horizonSun:[1.25,.7,.28],middle:[.16,.46,.66],middleSun:[.52,.56,.56],zenith:[.018,.2,.46],cloudLit:[1.35,.86,.48],cloudShade:[.72,.58,.6],deep:[.001,.085,.09],teal:[.004,.23,.18],glass:[.11,.64,.3],shallow:[.07,.56,.38],propSun:[1.46,1.06,.58],propAmbient:[.36,.42,.42],night:0,aurora:0}},{id:`carnival`,name:`Carnival Pier`,line:`Sunset, candy floss and a very big wheel`,accent:`#ff7a3d`,accent2:`#a45bff`,look:{sun:[1.15,.58,.34],ambient:[.52,.42,.6],horizon:[.86,.36,.5],horizonSun:[1.5,.62,.22],middle:[.4,.22,.62],middleSun:[.92,.36,.42],zenith:[.06,.07,.38],cloudLit:[1.5,.62,.42],cloudShade:[.6,.32,.58],deep:[.018,.05,.14],teal:[.04,.14,.28],glass:[.36,.42,.52],shallow:[.32,.28,.42],propSun:[1.5,.8,.48],propAmbient:[.52,.36,.56],night:.28,aurora:0}},{id:`penguin`,name:`Penguin Point`,line:`Bring a scarf. The locals are loud`,accent:`#19b8e6`,accent2:`#ff5f8f`,look:{sun:[.86,.82,.9],ambient:[.46,.56,.72],horizon:[.46,.6,.86],horizonSun:[1,.7,.72],middle:[.1,.26,.62],middleSun:[.3,.36,.7],zenith:[.014,.06,.26],cloudLit:[.96,.78,.92],cloudShade:[.46,.52,.74],deep:[.004,.07,.15],teal:[.01,.19,.32],glass:[.12,.58,.72],shallow:[.14,.48,.6],propSun:[.92,.82,.88],propAmbient:[.42,.52,.74],night:.35,aurora:1}}],i=e=>r.findIndex(t=>t.id===e),a=class{constructor(e=Math.random){n(this,`bag`,[]),n(this,`last`,-1),n(this,`rnd`,void 0),this.rnd=e}next(){if(!this.bag.length){this.bag=r.map((e,t)=>t);for(let e=this.bag.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[this.bag[e],this.bag[t]]=[this.bag[t],this.bag[e]]}this.bag.at(-1)===this.last&&this.bag.unshift(this.bag.pop())}return this.last=this.bag.pop()}},o=(e,t,n)=>e<t?t:e>n?n:e,s=(e,t,n)=>e+(t-e)*n,c=(e,t,n)=>{let r=o((n-e)/(t-e),0,1);return r*r*(3-2*r)},l=(e,t,n,r)=>s(t,e,Math.exp(-n*r)),u=e=>{let t=(e+Math.PI)%(Math.PI*2);return(t<0?t+Math.PI*2:t)-Math.PI},d=Math.PI/180,f=[`potato`,`low`,`mid`,`high`],p={high:{fps:60,fpsCap:0,dprCap:2,scaleMin:.6,scaleMax:1,budget:{calls:150,triangles:4e5,textureMB:256},post:`bloom`,toneMap:!0,chop:8,pixelChop:!0,fineDetail:!0,envCube:256,cloudOctaves:3,oceanRings:170,oceanSpokes:288,heroX:320,heroV:128,noiseSize:512,anisotropy:8,puffs:1500,mist:1400,particles:1200,tornLip:!0,pbr:!0},mid:{fps:60,fpsCap:0,dprCap:1.5,scaleMin:.55,scaleMax:1,budget:{calls:100,triangles:2e5,textureMB:128},post:`fxaa`,toneMap:!0,chop:6,pixelChop:!0,fineDetail:!0,envCube:128,cloudOctaves:3,oceanRings:100,oceanSpokes:192,heroX:176,heroV:72,noiseSize:512,anisotropy:4,puffs:450,mist:450,particles:600,tornLip:!0,pbr:!0},low:{fps:30,fpsCap:30,dprCap:1.5,scaleMin:.5,scaleMax:.65,budget:{calls:60,triangles:8e4,textureMB:48},post:`none`,toneMap:!0,chop:4,pixelChop:!1,fineDetail:!1,envCube:0,cloudOctaves:2,oceanRings:72,oceanSpokes:128,heroX:112,heroV:48,noiseSize:256,anisotropy:2,puffs:260,mist:200,particles:520,tornLip:!0,pbr:!1},potato:{fps:30,fpsCap:30,dprCap:1.5,scaleMin:.4,scaleMax:.5,budget:{calls:40,triangles:4e4,textureMB:32},post:`none`,toneMap:!1,chop:4,pixelChop:!1,fineDetail:!1,envCube:0,cloudOctaves:2,oceanRings:52,oceanSpokes:96,heroX:88,heroV:40,noiseSize:256,anisotropy:1,puffs:100,mist:60,particles:160,tornLip:!0,pbr:!1}};function m(e){return e.maxTextureSize<4096?`potato`:e.isIPad?e.cores>=8?`mid`:`low`:e.isMobile?e.cores>=8&&(e.memoryGB??4)>=6?`mid`:`low`:e.cores<=2||e.memoryGB!==void 0&&e.memoryGB<=2?`low`:e.cores<=4||e.maxTextureSize<16384?`mid`:`high`}function h(e,t){if(!Number.isFinite(t)||t<=0)return e;let n=t<4?`high`:t<9?`mid`:t<26?`low`:`potato`;return f[Math.min(f.indexOf(e),f.indexOf(n))]}function g(e){return e===`auto`||e===`high`||e===`mid`||e===`low`||e===`potato`?e:null}var _=(e,t,n)=>Math.min(t,e.dprCap)*n,v=class{constructor(e){n(this,`scale`,void 0),n(this,`p95`,0),n(this,`samples`,new Float32Array(120)),n(this,`sorted`,new Float32Array(120)),n(this,`n`,0),n(this,`head`,0),n(this,`over`,0),n(this,`under`,0),n(this,`sinceChange`,0),n(this,`sinceEval`,0),n(this,`cfg`,void 0),this.cfg=e,this.scale=e.scaleMax}setTier(e){this.cfg=e,this.scale=e.scaleMax,this.clear()}clear(){this.n=this.head=0,this.over=this.under=this.sinceEval=this.sinceChange=0}sample(e){this.samples[this.head]=e,this.head=(this.head+1)%this.samples.length,this.n<this.samples.length&&this.n++;let t=e/1e3;if(this.sinceChange+=t,this.sinceEval+=t,this.sinceEval<.25||this.n<8)return!1;let n=this.sinceEval;this.sinceEval=0,this.p95=this.percentile(.95);let r=1e3/this.cfg.fps;if(this.over=this.p95>r*1.15?this.over+n:0,this.under=this.p95<r*.8||this.scale<this.cfg.scaleMax&&this.p95<r*1.04?this.under+n:0,this.sinceChange<.5)return!1;let i=this.scale;return this.over>=2?i=this.scale-.1:this.under>=4&&(i=this.scale+.05),(i=o(Math.round(i*100)/100,this.cfg.scaleMin,this.cfg.scaleMax))!==this.scale&&(this.scale=i,this.clear(),!0)}drop(){let e=Math.max(this.cfg.scaleMin,Math.round((this.scale-.1)*100)/100);return e>=this.scale?!1:(this.scale=e,this.clear(),!0)}percentile(e){if(this.n===0)return 0;let t=this.sorted.subarray(0,this.n);return t.set(this.samples.subarray(0,this.n)),t.sort(),t[Math.min(this.n-1,Math.floor(e*this.n))]}},y=class{constructor(){n(this,`ctx`,null),n(this,`master`,void 0),n(this,`sfx`,void 0),n(this,`music`,void 0),n(this,`white`,void 0),n(this,`pink`,void 0),n(this,`ocean`,void 0),n(this,`wash`,void 0),n(this,`rail`,void 0),n(this,`wind`,void 0),n(this,`tube`,void 0),n(this,`crowd`,void 0),n(this,`pad`,void 0),n(this,`volumes`,{sfx:.8,music:.4,muted:!1})}get running(){return this.ctx?.state===`running`}get state(){return this.ctx?.state??`none`}setVolumes(e,t,n){let r=this.volumes.muted;if(this.volumes={sfx:e,music:t,muted:n},r&&!n&&this.unlock(),!this.ctx)return;let i=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(e,i,.03),this.music.gain.setTargetAtTime(t,i,.03),this.master.gain.setTargetAtTime(n?0:.9,i,.02),n&&this.suspend()}unlock(){if(!this.volumes.muted){if(!this.ctx)try{this.ctx=new AudioContext,this.build(this.ctx)}catch{this.ctx=null;return}this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{})}}suspend(){this.ctx?.state===`running`&&this.ctx.suspend().catch(()=>{})}resume(){this.ctx&&!this.volumes.muted&&this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{})}build(e){this.master=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=6,t.attack.value=.004,t.release.value=.2,this.master.connect(t).connect(e.destination),this.sfx=e.createGain(),this.music=e.createGain(),this.sfx.connect(this.master),this.music.connect(this.master);let n=e.sampleRate*3;this.white=e.createBuffer(1,n,e.sampleRate),this.pink=e.createBuffer(1,n,e.sampleRate);let r=this.white.getChannelData(0),i=this.pink.getChannelData(0),a=0,o=0,s=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;r[e]=t,a=.99765*a+t*.099,o=.963*o+t*.2965,s=.57*s+t*1.0527,i[e]=(a+o+s+t*.1848)*.16}for(let e of[r,i])for(let t=0;t<2e3;t++){let r=t/2e3;e[t]=e[t]*r+e[n-2e3+t]*(1-r)}let c=(t,r,i,a)=>{let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=(n-2e3)/e.sampleRate;let s=e.createBiquadFilter();s.type=r,s.frequency.value=i,s.Q.value=a;let c=e.createGain();return c.gain.value=0,o.connect(s).connect(c),o.start(0,Math.random()*2),{gain:c,filter:s}};this.ocean=c(this.pink,`lowpass`,520,.3),this.ocean.gain.connect(this.sfx);let l=e.createOscillator(),u=e.createGain();l.frequency.value=.09,u.gain.value=170,l.connect(u).connect(this.ocean.filter.frequency),l.start();let d=c(this.pink,`lowpass`,1400,.4),f=e.createStereoPanner();d.gain.connect(f).connect(this.sfx),this.wash={...d,pan:f},this.rail=c(this.white,`bandpass`,2600,1.1),this.rail.gain.connect(this.sfx),this.wind=c(this.white,`highpass`,3200,.2),this.wind.gain.connect(this.sfx),this.crowd=c(this.pink,`bandpass`,1050,.9),this.crowd.gain.connect(this.sfx);let p=e.createOscillator(),m=e.createGain();p.frequency.value=5.3,m.gain.value=140,p.connect(m).connect(this.crowd.filter.frequency),p.start(),this.tube=c(this.pink,`lowpass`,420,3.2);let h=e.createDelay(.1),g=e.createGain();h.delayTime.value=.013,g.gain.value=.72,this.tube.gain.connect(h),h.connect(g).connect(h),h.connect(this.sfx),this.tube.gain.connect(this.sfx),this.pad=e.createGain(),this.pad.gain.value=0;let _=e.createBiquadFilter();_.type=`lowpass`,_.frequency.value=700,this.pad.connect(_).connect(this.music);for(let[t,n]of[[110,.2],[164.81,.14],[220.6,.12],[277.18,.07],[329.2,.06]]){let r=e.createOscillator(),i=e.createGain();r.type=`triangle`,r.frequency.value=t,i.gain.value=n;let a=e.createOscillator(),o=e.createGain();a.frequency.value=.05+t*2e-4,o.gain.value=n*.5,a.connect(o).connect(i.gain),a.start(),r.connect(i).connect(this.pad),r.start()}this.setVolumes(this.volumes.sfx,this.volumes.music,this.volumes.muted)}update(e,t=0){let n=this.ctx;if(!n||n.state!==`running`)return;let r=n.currentTime,i=e.surfer,a=e.wave,s=(e,t)=>{e.setTargetAtTime(t,r,.09)},c=e.state!==`PAUSED`,l=e.state===`RIDE`||e.state===`TAKEOFF`||e.state===`BARREL`,u=+(e.state===`BARREL`),d=o(a.h/4.7,.2,1);s(this.ocean.gain.gain,c?(.22+.25*d)*(1-u*.45):.06);let f=o(1-(i.r+2)/26,0,1);s(this.wash.gain.gain,c?(.12+.6*f)*d*(1-u*.4):0),s(this.wash.filter.frequency,700+1500*f),s(this.wash.pan.pan,o(.5-f*.4,-1,1));let p=Math.abs(i.rail)*o(i.speed/9,0,1);s(this.rail.gain.gain,c&&l?.015+p*.15:0),s(this.rail.filter.frequency,2e3+o(i.speed/14,0,1)*3e3),s(this.wind.gain.gain,c&&e.playing?o((i.speed-4)/12,0,1)*.07:0),s(this.tube.gain.gain,c?u*.5:0),s(this.crowd.gain.gain,c&&e.playing?.03+t*t*.42*(1-u*.6):.02),s(this.pad.gain,e.state===`TITLE`||e.state===`RESULTS`?.5:.05)}burst(e,t,n,r,i,a,o=.01){let s=this.ctx;if(!s||s.state!==`running`)return;let c=s.currentTime,l=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain();l.buffer=e,u.type=t,u.Q.value=.8,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(r,c+i),d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(a,c+o),d.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(u).connect(d).connect(this.sfx),l.start(c,Math.random()),l.stop(c+i+.05)}tone(e,t,n,r,i=`sine`,a=0){let o=this.ctx;if(!o||o.state!==`running`)return;let s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+n),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(r,s+.008),l.gain.exponentialRampToValueAtTime(1e-4,s+n),c.connect(l).connect(this.sfx),c.start(s),c.stop(s+n+.05)}click(){this.tone(520,380,.07,.09)}launch(){this.burst(this.white,`bandpass`,700,4200,.5,.2,.05)}event(e,t){if(!this.ctx)return;let n=1+(t-1)*.16;switch(e){case`PUMP`:this.burst(this.pink,`lowpass`,900,180,.28,.42),this.tone(95,62,.16,.22);break;case`WIPEOUT`:this.burst(this.pink,`lowpass`,2600,160,1.6,.9,.02),this.tone(70,32,.5,.5);break;case`AIR`:this.whoop(),this.burst(this.pink,`lowpass`,1400,120,.45,.7),this.tone(110,44,.24,.5),this.chime(n);break;case`CARVE`:this.tone(520*n,520*n,.09,.05,`triangle`);break;case`SNAP`:case`CUTBACK`:case`FLOATER`:this.burst(this.white,`bandpass`,3800,1500,.35,.18),this.chime(n);break;case`CLEAN LIP`:this.burst(this.white,`bandpass`,1800,7e3,.28,.24),this.tone(660,1320,.18,.1,`triangle`);break;case`BARREL EXIT`:this.whoop(),this.burst(this.white,`highpass`,900,5200,.7,.4,.03),this.tone(82,40,.35,.5),this.rise(n);break;case`FLOW FULL`:this.rise(1.33);break;case`LATE DROP`:this.burst(this.pink,`lowpass`,1800,200,.4,.5),this.chime(n*1.2);break;case`CLEAN EXIT`:case`CLEAN`:case`DROP IN`:case`CLOSE CALL`:this.chime(n*1.12);break;case`TOO HIGH`:case`EARLY`:case`LATE`:case`TOO SLOW`:case`NOT AT THE LIP`:case`WRONG ANGLE`:case`MISSED IT`:this.tone(190,120,.2,.1,`triangle`)}}whoop(){for(let e=0;e<4;e++){let t=420+Math.random()*380;this.tone(t,t*1.7,.34,.03,`sawtooth`,.12+e*.09)}}rise(e){for(let t=0;t<4;t++){let n=523*e*2**([0,4,7,12][t]/12);this.tone(n,n,.26,.075,`triangle`,t*.065)}}chime(e){this.tone(587*e,587*e,.22,.075,`triangle`),this.tone(880*e,880*e,.3,.055,`triangle`,.07)}},b=e=>/iPad/.test(e.userAgent)||e.platform===`MacIntel`&&(e.maxTouchPoints??0)>1,x=e=>b(e)||/iPhone/.test(e.userAgent),S=/CriOS|FxiOS|EdgiOS|GSA\/|OPT\/|OPiOS|DuckDuckGo|Ddg\//,C=e=>x(e)&&/Version\/\d/.test(e.userAgent)&&/Safari\//.test(e.userAgent)&&!S.test(e.userAgent),w=()=>matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches||navigator.standalone===!0;function T(e,t,n){return{isIPad:b(e),isMobile:/iPhone|Android|Mobile/.test(e.userAgent),cores:e.hardwareConcurrency??4,memoryGB:e.deviceMemory,maxTextureSize:t,software:/swiftshader|llvmpipe|software/i.test(n)}}var E=e=>`pacing ${e.ok?`ok`:`degraded`}, late frames ${(e.late*100).toFixed(1)}%, longest ${Math.round(e.longest)} ms`;function D(e){let t=t=>t.exec(e.userAgent)?.[1],n=/(CriOS|FxiOS|EdgiOS|GSA)\/(\d+)/.exec(e.userAgent);if(n)return`${{CriOS:`Chrome`,FxiOS:`Firefox`,EdgiOS:`Edge`,GSA:`Google app`}[n[1]]} ${n[2]} on iOS`;let r=t(/Chrome\/(\d+)/),i=t(/Version\/([\d.]+).*Safari/),a=t(/Firefox\/(\d+)/);return r?`Chrome ${r}`:i?`Safari ${i}`:a?`Firefox ${a}`:/AppleWebKit/.test(e.userAgent)&&x(e)?`inside another app`:`unknown browser`}var O=(e,t)=>[`BOMBORA ${t.build}`,b(e)?`iPad`:/iPhone/.test(e.userAgent)?`iPhone`:e.platform||`unknown device`,D(e),t.standalone?`from the Home Screen`:`in the browser`,`${t.tier} quality`,`${Math.round(1e3/t.avgMs)} fps`,`p50 ${t.pacing.p50.toFixed(1)} ms`,`p95 ${t.pacing.p95.toFixed(1)} ms`,E(t.pacing),`graphics ${t.gpuLag} behind`,...t.before?[`lowered from scale ${t.before.scale.toFixed(2)} where it was: ${E(t.before.pacing)}`]:[],`measured ${t.seconds} s`,`screen ${t.width}x${t.height} @${t.ratio}`,`drawn ${t.drawn}, scale ${t.scale.toFixed(2)}`,t.renderer||`unknown graphics`,`${e.hardwareConcurrency??`?`} cores`,`offline copy ${t.savedCopy?`ready`:`not ready`}`].join(`, `),k={KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,KeyW:`pump`,ArrowUp:`pump`,KeyS:`stall`,ArrowDown:`stall`,Space:`jump`,ShiftLeft:`tuck`,ShiftRight:`tuck`,KeyQ:`spinLeft`,KeyE:`spinRight`,KeyR:`reset`,Escape:`pause`,Enter:`confirm`,NumpadEnter:`confirm`,KeyP:`perf`,KeyM:`mute`,KeyC:`class`,KeyF:`code`,KeyL:`learn`,KeyN:`beach`},A=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),j=[[`A / D or ← / →`,`Carve down / up the face`],[`W or ↑`,`Pump at the bottom of the face; paddle`],[`S or ↓`,`Slow down; go deeper in the barrel`],[`Space`,`Take off; launch off the top`],[`Shift`,`Tuck for the barrel; grab in the air`],[`Q / E`,`Roll in the air`],[`R (hold 1 s)`,`Back to paddle-out`],[`Esc`,`Pause`],[`C (title)`,`Class Mode, 60 seconds`],[`L (title)`,`Learn to Surf, six short lessons`],[`F (title)`,`Type a friend's four-digit code`],[`N (title)`,`Next beach`],[`P / M`,`Performance overlay / mute`]],ee=[[`Climb / Drop`,`Left thumb. Up and down the face; spin in the air`],[`Slow`,`Drop back toward the barrel; go deeper inside it`],[`Pump`,`Right thumb, low on the wave; paddle; flip in the air`],[`Launch`,`Stand up; launch off the top`],[`Tuck`,`Hold in the barrel; grab in the air`],[`Pause`,`Next wave, settings, and leaving`]],M=[`left`,`right`,`pump`,`stall`,`jump`,`tuck`,`spinLeft`,`spinRight`,`reset`],te=class{constructor(){n(this,`held`,new Set),n(this,`fingers`,new Map),n(this,`tapped`,new Set),n(this,`onPress`,()=>{}),n(this,`onAny`,()=>{}),n(this,`onMode`,()=>{})}keydown(e){if(e.metaKey||e.ctrlKey)return;this.onAny();let t=k[e.code];if(!t)return;this.onMode(`keys`);let n=e.target?.tagName;(n!==`INPUT`&&n!==`SELECT`&&n!==`TEXTAREA`||t===`pause`)&&(n!==`BUTTON`||t!==`confirm`&&t!==`jump`)&&(A.has(e.code)&&e.preventDefault?.(),e.repeat||this.held.has(e.code)||(this.held.add(e.code),this.tapped.add(t),this.onPress(t)))}keyup(e){this.held.delete(e.code)}clear(){this.held.clear(),this.fingers.clear(),this.tapped.clear()}hold(e,t){t?(this.fingers.set(e,t),this.tapped.add(t)):this.fingers.delete(e)}isDown(e){for(let t of this.held)if(k[t]===e)return!0;for(let t of this.fingers.values())if(t===e)return!0;return!1}writeTo(e){for(let t of M)e[t]=this.isDown(t)||this.tapped.has(t);this.tapped.clear()}attach(e){e.addEventListener(`keydown`,e=>this.keydown(e)),e.addEventListener(`keyup`,e=>this.keyup(e)),e.addEventListener(`blur`,()=>this.clear());for(let t of[`pointerup`,`touchend`,`click`])e.addEventListener(t,()=>this.onAny());e.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.onMode(`touch`),this.onAny()},!0)}},ne=1/30,re=class{constructor(e){n(this,`running`,!1),n(this,`fpsCap`,0),n(this,`raf`,0),n(this,`last`,-1),n(this,`frame`,void 0),n(this,`tick`,e=>{if(!this.running)return;if(this.raf=requestAnimationFrame(this.tick),this.last<0){this.last=e;return}let t=e-this.last;this.fpsCap>0&&t<1e3/this.fpsCap-3||(this.last=e,this.frame(Math.min(t/1e3,ne),t))}),this.frame=e}start(){this.running||(this.running=!0,this.last=-1,this.raf=requestAnimationFrame(this.tick))}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resetClock(){this.last=-1}};async function ie(e){try{let t=`bombora-${e}`;return!(`caches`in window)||navigator.serviceWorker?.controller==null||!await caches.has(t)?!1:(await(await caches.open(t)).keys()).length>=3}catch{return!1}}var ae=e=>new URLSearchParams(e).has(`sw-reset`),oe=`bombora.turned`;function se(e,t){let n=[...e].sort((e,t)=>e-t),r=e=>n[Math.min(n.length-1,Math.floor(n.length*e))]??0,i=n.filter(e=>e>t*1.5-1).length/Math.max(1,n.length),a=n.at(-1)??0;return{p50:r(.5),p95:r(.95),late:i,longest:a,ok:n.length>0&&i<=.05&&a<t*4}}var ce=class{constructor(){n(this,`fence`,null),n(this,`waited`,0),n(this,`seen`,[])}frame(e){if(this.fence){if(this.waited++,e.getSyncParameter(this.fence,e.SYNC_STATUS)!==e.SIGNALED)return;this.seen.push(this.waited),e.deleteSync(this.fence),this.fence=null}this.fence=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),this.waited=0,e.flush()}end(e){this.fence&&=(e.deleteSync(this.fence),null);let t=[...this.seen,...this.waited>30?[this.waited]:[]].sort((e,t)=>e-t);return t[Math.min(t.length-1,Math.floor(t.length*.95))]??0}},le,ue,de,fe,pe,me,he,ge,_e,ve=`attached`,ye=1e3,be=1001,xe=1002,Se=1003,Ce=1004,we=1005,Te=1006,N=1007,Ee=1008,et=1009,tt=1010,nt=1011,rt=1012,it=1013,at=1014,P=1015,ot=1016,st=1017,ct=1018,lt=1020,ut=35902,F=35899,I=1021,dt=1022,ft=1023,pt=1026,mt=1027,ht=1028,gt=1029,_t=1030,vt=1031,yt=1033,bt=33776,xt=33777,St=33778,Ct=33779,wt=35840,Tt=35841,Et=35842,en=35843,tn=36196,nn=37492,rn=37496,an=37488,on=37489,sn=37490,cn=37491,ln=37808,un=37809,dn=37810,fn=37811,pn=37812,mn=37813,hn=37814,gn=37815,_n=37816,vn=37817,yn=37818,bn=37819,xn=37820,Sn=37821,Cn=36492,wn=36494,Tn=36495,En=36283,er=36284,tr=36285,nr=36286,rr=2300,ir=2301,ar=2302,or=2303,sr=2400,cr=2401,lr=2402,ur=3200,dr=`srgb`,fr=`srgb-linear`,pr=`linear`,mr=`srgb`,hr=7680,gr=35044,_r=35048,vr=2e3;function yr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function br(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Sr(){let e=xr(`canvas`);return e.style.display=`block`,e}var Cr={};function wr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Er(...e){let t=e.join(` `);t in Cr||(Cr[t]=!0,L(...e))}function ei(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ti={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ri=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ii=Math.PI/180,ai=180/Math.PI;function oi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ri[e&255]+ri[e>>8&255]+ri[e>>16&255]+ri[e>>24&255]+`-`+ri[t&255]+ri[t>>8&255]+`-`+ri[t>>16&15|64]+ri[t>>24&255]+`-`+ri[n&63|128]+ri[n>>8&255]+`-`+ri[n>>16&255]+ri[n>>24&255]+ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function si(e,t){return(e%t+t)%t}function ci(e,t,n){return(1-n)*e+n*t}function li(e){return 2**Math.floor(Math.log2(e))}function ui(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function di(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}he=Symbol.iterator;var B=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[he](){yield this.x,yield this.y}};le=B,le.prototype.isVector2=!0;var pi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};ge=Symbol.iterator;var V=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mi.copy(this).projectOnVector(e),this.sub(mi)}reflect(e){return this.sub(mi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[ge](){yield this.x,yield this.y,yield this.z}};ue=V,ue.prototype.isVector3=!0;var mi=new V,hi=new pi,H=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Er(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gi.makeScale(e,t)),this}rotate(e){return Er(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gi.makeRotation(-e)),this}translate(e,t){return Er(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};de=H,de.prototype.isMatrix3=!0;var gi=new H,_i=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vi=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),U=function(){let e={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yi(e.r),e.g=yi(e.g),e.b=yi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bi(e.r),e.g=bi(e.g),e.b=bi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[fr]:{primaries:t,whitePoint:r,transfer:pr,toXYZ:_i,fromXYZ:vi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dr},outputColorSpaceConfig:{drawingBufferColorSpace:dr}},[dr]:{primaries:t,whitePoint:r,transfer:mr,toXYZ:_i,fromXYZ:vi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dr}}}),e}();function yi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xi,Si=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=xr(`canvas`)),xi.width=e.width,xi.height=e.height;let t=xi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yi(t[e]/255)*255):t[e]=yi(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ci=0,wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ti(r[t].image)):e.push(Ti(r[t]))}else e=Ti(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ti(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Si.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Ei=0,ea=new V,ta=class e extends ni{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=be,i=be,a=Te,o=Ee,s=ft,c=et,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=oi(),this.name=``,this.source=new wi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ye:e.x-=Math.floor(e.x);break;case be:e.x=e.x<0?0:1;break;case xe:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ye:e.y-=Math.floor(e.y);break;case be:e.y=e.y<0?0:1;break;case xe:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ta.DEFAULT_IMAGE=null,ta.DEFAULT_MAPPING=300,ta.DEFAULT_ANISOTROPY=1,_e=Symbol.iterator;var na=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[_e](){yield this.x,yield this.y,yield this.z,yield this.w}};fe=na,fe.prototype.isVector4=!0;var ra=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new na(0,0,e,t),this.scissorTest=!1,this.viewport=new na(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ta({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ia=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Se,this.minFilter=Se,this.wrapR=be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Se,this.minFilter=Se,this.wrapR=be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sa=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ca.setFromMatrixColumn(e,0).length(),i=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ua,e,da)}lookAt(e,t,n){let r=this.elements;return ma.subVectors(e,t),ma.lengthSq()===0&&(ma.z=1),ma.normalize(),fa.crossVectors(n,ma),fa.lengthSq()===0&&(Math.abs(n.z)===1?ma.x+=1e-4:ma.z+=1e-4,ma.normalize(),fa.crossVectors(n,ma)),fa.normalize(),pa.crossVectors(ma,fa),r[0]=fa.x,r[4]=pa.x,r[8]=ma.x,r[1]=fa.y,r[5]=pa.y,r[9]=ma.y,r[2]=fa.z,r[6]=pa.z,r[10]=ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ca.set(r[0],r[1],r[2]).length(),o=ca.set(r[4],r[5],r[6]).length(),s=ca.set(r[8],r[9],r[10]).length();i<0&&(a=-a),la.copy(this);let c=1/a,l=1/o,u=1/s;return la.elements[0]*=c,la.elements[1]*=c,la.elements[2]*=c,la.elements[4]*=l,la.elements[5]*=l,la.elements[6]*=l,la.elements[8]*=u,la.elements[9]*=u,la.elements[10]*=u,t.setFromRotationMatrix(la),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pe=sa,pe.prototype.isMatrix4=!0;var ca=new V,la=new sa,ua=new V(0,0,0),da=new V(1,1,1),fa=new V,pa=new V,ma=new V,ha=new sa,ga=new pi,_a=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ga.setFromEuler(this),this.setFromQuaternion(ga,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_a.DEFAULT_ORDER=`XYZ`;var va=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ya=0,ba=new V,xa=new pi,Sa=new sa,Ca=new V,wa=new V,Ta=new V,Ea=new pi,eo=new V(1,0,0),to=new V(0,1,0),no=new V(0,0,1),ro={type:`added`},io={type:`removed`},ao={type:`childadded`,child:null},oo={type:`childremoved`,child:null},so=!0,co=!0,lo=class e extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=oi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new _a,r=new pi,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sa},normalMatrix:{value:new H}}),this.matrix=new sa,this.matrixWorld=new sa,this.matrixAutoUpdate=so,this.matrixWorldAutoUpdate=co,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(eo,e)}rotateY(e){return this.rotateOnAxis(to,e)}rotateZ(e){return this.rotateOnAxis(no,e)}translateOnAxis(e,t){return ba.copy(e).applyQuaternion(this.quaternion),this.position.add(ba.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eo,e)}translateY(e){return this.translateOnAxis(to,e)}translateZ(e){return this.translateOnAxis(no,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(wa,Ca,this.up):Sa.lookAt(Ca,wa,this.up),this.quaternion.setFromRotationMatrix(Sa),r&&(Sa.extractRotation(r.matrixWorld),xa.setFromRotationMatrix(Sa),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Ea,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co=e}};lo.DEFAULT_UP=new V(0,1,0);var uo=class extends lo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fo={type:`move`},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new uo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ho={h:0,s:0,l:0},go={h:0,s:0,l:0};function _o(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,U.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=U.workingColorSpace){return this.r=e,this.g=t,this.b=n,U.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=U.workingColorSpace){if(e=si(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_o(i,r,e+1/3),this.g=_o(i,r,e),this.b=_o(i,r,e-1/3)}return U.colorSpaceToWorking(this,r),this}setStyle(e,t=dr){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dr){let n=mo[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dr){return U.workingToColorSpace(vo.copy(this),e),Math.round(z(vo.r*255,0,255))*65536+Math.round(z(vo.g*255,0,255))*256+Math.round(z(vo.b*255,0,255))}getHexString(e=dr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=U.workingColorSpace){U.workingToColorSpace(vo.copy(this),t);let n=vo.r,r=vo.g,i=vo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=U.workingColorSpace){return U.workingToColorSpace(vo.copy(this),t),e.r=vo.r,e.g=vo.g,e.b=vo.b,e}getStyle(e=dr){U.workingToColorSpace(vo.copy(this),e);let t=vo.r,n=vo.g,r=vo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ho),this.setHSL(ho.h+e,ho.s+t,ho.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ho),e.getHSL(go),ho.s===0&&(ho.h=go.h),go.s===0&&(go.h=ho.h);let n=ci(ho.h,go.h,t),r=ci(ho.s,go.s,t),i=ci(ho.l,go.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vo=new W;W.NAMES=mo;var yo=class extends lo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=new V,xo=new V,So=new V,Co=new V,wo=new V,To=new V,Eo=new V,es=new V,ts=new V,ns=new V,rs=new na,is=new na,as=new na,os=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bo.subVectors(e,t),r.cross(bo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bo.subVectors(r,t),xo.subVectors(n,t),So.subVectors(e,t);let a=bo.dot(bo),o=bo.dot(xo),s=bo.dot(So),c=xo.dot(xo),l=xo.dot(So),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Co)!==null&&Co.x>=0&&Co.y>=0&&Co.x+Co.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Co)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Co.x),s.addScaledVector(a,Co.y),s.addScaledVector(o,Co.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rs.setScalar(0),is.setScalar(0),as.setScalar(0),rs.fromBufferAttribute(e,t),is.fromBufferAttribute(e,n),as.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rs,i.x),a.addScaledVector(is,i.y),a.addScaledVector(as,i.z),a}static isFrontFacing(e,t,n,r){return bo.subVectors(n,t),xo.subVectors(e,t),bo.cross(xo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bo.subVectors(this.c,this.b),xo.subVectors(this.a,this.b),bo.cross(xo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wo.subVectors(r,n),To.subVectors(i,n),es.subVectors(e,n);let s=wo.dot(es),c=To.dot(es);if(s<=0&&c<=0)return t.copy(n);ts.subVectors(e,r);let l=wo.dot(ts),u=To.dot(ts);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wo,a);ns.subVectors(e,i);let f=wo.dot(ns),p=To.dot(ns);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(To,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Eo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Eo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wo,a).addScaledVector(To,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ls):ls.fromBufferAttribute(r,t),ls.applyMatrix4(e.matrixWorld),this.expandByPoint(ls);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ls),ls.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_s),vs.subVectors(this.max,_s),ds.subVectors(e.a,_s),fs.subVectors(e.b,_s),ps.subVectors(e.c,_s),!Ss(xs,ds,fs,ps,vs)))return!1;ms.subVectors(fs,ds),hs.subVectors(ps,fs),gs.subVectors(ds,ps);let t=[0,-ms.z,ms.y,0,-hs.z,hs.y,0,-gs.z,gs.y,ms.z,0,-ms.x,hs.z,0,-hs.x,gs.z,0,-gs.x,-ms.y,ms.x,0,-hs.y,hs.x,0,-gs.y,gs.x,0];return Ss(t,ds,fs,ps,vs)?(ys.crossVectors(ms,hs),t=[ys.x,ys.y,ys.z],Ss(t,ds,fs,ps,vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new V,new V,new V,new V,new V,new V,new V,new V],ls=new V,us=new ss,ds=new V,fs=new V,ps=new V,ms=new V,hs=new V,gs=new V,_s=new V,vs=new V,ys=new V,bs=new V,xs=[1,0,0,0,1,0,0,0,1];function Ss(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bs.fromArray(e,a);let o=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),s=t.dot(bs),c=n.dot(bs),l=r.dot(bs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cs=new V,ws=new B,Ts=0,Es=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ts++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gr,this.updateRanges=[],this.gpuType=P,this.version=0,this._normalizationScale=e===void 0?void 0:ui(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix4(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyNormalMatrix(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.transformDirection(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?di(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fi(e,this.array):Math.round(e*t)}},ec=class extends Es{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tc=class extends Es{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nc=class extends Es{constructor(e,t,n){super(new Float32Array(e),t,n)}},rc=new ss,ic=new V,ac=new V,oc=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ic.subVectors(e,this.center);let t=ic.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ic,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ic.copy(e.center).add(ac)),this.expandByPoint(ic.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sc=0,cc=new sa,lc=new lo,uc=new V,dc=new ss,fc=new ss,pc=new V,mc=new V,hc=new V,gc=class e extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=oi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yr(e)?tc:ec)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cc.makeRotationFromQuaternion(e),this.applyMatrix4(cc),this}rotateX(e){return cc.makeRotationX(e),this.applyMatrix4(cc),this}rotateY(e){return cc.makeRotationY(e),this.applyMatrix4(cc),this}rotateZ(e){return cc.makeRotationZ(e),this.applyMatrix4(cc),this}translate(e,t,n){return cc.makeTranslation(e,t,n),this.applyMatrix4(cc),this}scale(e,t,n){return cc.makeScale(e,t,n),this.applyMatrix4(cc),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uc).negate(),this.translate(uc.x,uc.y,uc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,dc.min),hc.addVectors(this.boundingBox.max,dc.max),this.boundingBox.expandByPoint(mc),this.boundingBox.expandByPoint(hc)):(this.boundingBox.expandByPoint(dc.min),this.boundingBox.expandByPoint(dc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(dc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(dc.min,fc.min),hc.addVectors(dc.max,fc.max),dc.expandByPoint(mc),dc.expandByPoint(hc)):(dc.expandByPoint(fc.min),dc.expandByPoint(fc.max))}dc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pc.fromBufferAttribute(a,t),o&&(uc.fromBufferAttribute(e,t),pc.add(uc)),r=Math.max(r,n.distanceToSquared(pc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Es(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Es(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pc.fromBufferAttribute(e,t),pc.normalize(),e.setXYZ(t,pc.x,pc.y,pc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Es(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_c=new V,vc=new V,yc=new H,bc=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_c.subVectors(n,t).cross(vc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_c),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yc.getNormalMatrix(e),r=this.coplanarPoint(_c).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xc=0,Sc=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=oi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cc=new V,wc=new V,Tc=new V,Ec=new V,el=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cc.copy(this.origin).addScaledVector(this.direction,t),Cc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wc.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ec.copy(this.origin).sub(wc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Tc),o=Ec.dot(this.direction),s=-Ec.dot(Tc),c=Ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wc).addScaledVector(Tc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Cc.subVectors(e.center,this.origin);let n=Cc.dot(this.direction),r=Cc.dot(Cc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tl=class extends Sc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nl=new sa,rl=new el,il=new oc,al=new V,ol=new V,sl=new V,cl=new V,ll=new V,ul=new V,dl=new V,fl=new B,pl=new B,ml=new B,hl=new na,gl=new na,_l=new V,vl=new V,yl=class extends lo{constructor(e=new gc,t=new tl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hl.fromBufferAttribute(a[e],t),o?gl.addScaledVector(hl,r):gl.addScaledVector(hl.sub(n),r))}n.add(gl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),rl.copy(e.ray).recast(e.near),il.containsPoint(rl.origin)===!1&&(rl.intersectSphere(il,al)===null||rl.origin.distanceToSquared(al)>(e.far-e.near)**2)||(nl.copy(i).invert(),rl.copy(e.ray).applyMatrix4(nl),(n.boundingBox===null||rl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vl.copy(s),vl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vl);return c<n.near||c>n.far?null:{distance:c,point:vl.clone(),object:e}}function xl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ol),e.getVertexAttribute(`position`,c,sl),e.getVertexAttribute(`position`,l,cl);let u=bl(e,t,n,r,ol,sl,cl,_l);if(u){let t=new V;os.getBarycoord(_l,ol,sl,cl,t),i&&(e.getVertexAttribute(`uv`,s,fl),e.getVertexAttribute(`uv`,c,pl),e.getVertexAttribute(`uv`,l,ml),u.uv=new B().addScaledVector(fl,t.x).addScaledVector(pl,t.y).addScaledVector(ml,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fl),e.getVertexAttribute(`uv1`,c,pl),e.getVertexAttribute(`uv1`,l,ml),u.uv1=new B().addScaledVector(fl,t.x).addScaledVector(pl,t.y).addScaledVector(ml,t.z)),o&&(e.getVertexAttribute(`normal`,s,ll),e.getVertexAttribute(`normal`,c,ul),e.getVertexAttribute(`normal`,l,dl),u.normal=new V().addScaledVector(ll,t.x).addScaledVector(ul,t.y).addScaledVector(dl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};os.getNormal(ol,sl,cl,n.normal),u.face=n,u.barycoord=t}return u}var Sl=new na,Cl=new na,wl=new na,Tl=new na,El=new na,eu=new V,tu=new oc,nu=new sa,ru=new el,iu=class extends yl{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ve,this.bindMatrix=new sa,this.bindMatrixInverse=new sa,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ss),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,eu),this.boundingBox.expandByPoint(eu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,eu),this.boundingSphere.expandByPoint(eu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(r),e.ray.intersectsSphere(tu)!==!1&&(nu.copy(r).invert(),ru.copy(e.ray).applyMatrix4(nu),this.boundingBox===null||ru.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ru))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(El.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,El),n.x=El.x,n.y=El.y,n.z=El.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new na,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Cl.fromBufferAttribute(r.attributes.skinIndex,e),wl.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Sl.copy(t),t.set(0,0,0,0)):(Sl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Sl.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=wl.getComponent(e);if(r!==0){let i=Cl.getComponent(e);Tl.copy(Sl).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Tl,r)}}return t.isVector4&&(t.w=Sl.w),t.applyMatrix4(this.bindMatrixInverse)}},au=class extends lo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ou=class extends ta{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Se,l=Se,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},su=new sa,cu=new sa,lu=class e{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new sa)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new sa;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:cu;su.multiplyMatrices(i,t[r]),su.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ou(t,e,e,ft,P);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new au),this.bones.push(i),this.boneInverses.push(new sa().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},uu=class extends Es{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},du=new oc,fu=new B(.5,.5),pu=new V,mu=class{constructor(e=new bc,t=new bc,n=new bc,r=new bc,i=new bc,a=new bc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),du.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),du.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(du)}intersectsSprite(e){return du.center.set(0,0,0),du.radius=.7071067811865476+fu.distanceTo(e.center),du.applyMatrix4(e.matrixWorld),this.intersectsSphere(du)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pu.x=r.normal.x>0?e.max.x:e.min.x,pu.y=r.normal.y>0?e.max.y:e.min.y,pu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new sa,gu=class e{constructor(){this.coordinateSystem=vr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new mu),n[e].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_u=class extends Sc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vu=new sa,yu=new el,bu=new oc,xu=new V,Su=class extends lo{constructor(e=new gc,t=new _u){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bu.copy(n.boundingSphere),bu.applyMatrix4(r),bu.radius+=i,e.ray.intersectsSphere(bu)===!1)return;vu.copy(r).invert(),yu.copy(e.ray).applyMatrix4(vu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xu.fromBufferAttribute(l,n),Cu(xu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xu.fromBufferAttribute(l,a),Cu(xu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cu(e,t,n,r,i,a,o){let s=yu.distanceSqToPoint(e);if(s<n){let n=new V;yu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wu=class extends ta{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tu=class extends ta{constructor(e,t,n=at,r,i,a,o=Se,s=Se,c,l=pt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eu=class extends Tu{constructor(e,t=at,n=301,r,i,a=Se,o=Se,s,c=pt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ed=class extends ta{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},td=class e extends gc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nc(c,3)),this.setAttribute(`normal`,new nc(l,3)),this.setAttribute(`uv`,new nc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nd=class e extends gc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nc(p,3)),this.setAttribute(`normal`,new nc(m,3)),this.setAttribute(`uv`,new nc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rd=class e extends gc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new nc(p,3)),this.setAttribute(`normal`,new nc(m,3)),this.setAttribute(`uv`,new nc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function id(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(od(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(od(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ad(e){let t={};for(let n=0;n<e.length;n++){let r=id(e[n]);for(let e in r)t[e]=r[e]}return t}function od(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:U.workingColorSpace}var ld={clone:id,merge:ad},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fd=class extends Sc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=id(e.uniforms),this.uniformsGroups=sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new na().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sa().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pd=class extends fd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},md=class extends Sc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hd=class extends Sc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gd=class extends Sc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ur,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_d=class extends Sc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xd=class extends bd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sr,endingEnd:sr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cr:i=e,o=2*t-n;break;case lr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case cr:a=e,s=2*n-t;break;case lr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sd=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cd=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wd=class extends bd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ef(n,t,g,y,r);i[p]=Td(x,o,_,b,m)}return i}};function Td(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ed(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ef(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Td(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ed(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var tf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vd(t,this.TimeBufferType),this.values=vd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vd(e.times,Array),values:vd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yd(e.settings)&&(n.settings={inTangents:vd(e.settings.inTangents,Array),outTangents:vd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case ir:t=this.InterpolantFactoryMethodLinear;break;case ar:t=this.InterpolantFactoryMethodSmooth;break;case or:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return ar;case this.InterpolantFactoryMethodBezier:return or}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yd(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yd(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&br(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ar,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function rf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}tf.prototype.ValueTypeName=``,tf.prototype.TimeBufferType=Float32Array,tf.prototype.ValueBufferType=Float32Array,tf.prototype.DefaultInterpolation=ir;var af=class extends tf{constructor(e,t,n){super(e,t,n)}};af.prototype.ValueTypeName=`bool`,af.prototype.ValueBufferType=Array,af.prototype.DefaultInterpolation=rr,af.prototype.InterpolantFactoryMethodLinear=void 0,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`color`;var sf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`number`;var cf=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pi.slerpFlat(i,0,a,c-o,a,c,s);return i}},lf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}};lf.prototype.ValueTypeName=`quaternion`,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends tf{constructor(e,t,n){super(e,t,n)}};uf.prototype.ValueTypeName=`string`,uf.prototype.ValueBufferType=Array,uf.prototype.DefaultInterpolation=rr,uf.prototype.InterpolantFactoryMethodLinear=void 0,uf.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName=`vector`;var ff=class extends lo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pf=class extends ff{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(lo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mf=new sa,hf=new V,gf=new V,_f=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=et,this.map=null,this.mapPass=null,this.matrix=new sa,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mu,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new na(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vf=new V,yf=new pi,bf=new V,xf=class extends lo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sa,this.projectionMatrix=new sa,this.projectionMatrixInverse=new sa,this.coordinateSystem=vr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vf,yf,bf),bf.x===1&&bf.y===1&&bf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vf,yf,bf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vf,yf,bf),bf.x===1&&bf.y===1&&bf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vf,yf,bf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sf=new V,Cf=new B,wf=new B,Tf=class extends xf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ai*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ii*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ai*2*Math.atan(Math.tan(ii*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sf.x,Sf.y).multiplyScalar(-e/Sf.z),Sf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sf.x,Sf.y).multiplyScalar(-e/Sf.z)}getViewSize(e,t){return this.getViewBounds(e,Cf,wf),t.subVectors(wf,Cf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ii*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ef=class extends xf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ep=class extends _f{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tp=class extends ff{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(lo.DEFAULT_UP),this.updateMatrix(),this.target=new lo,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},np=class extends gc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},rp=-90,ip=1,ap=class extends lo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tf(rp,ip,e,t);r.layers=this.layers,this.add(r);let i=new Tf(rp,ip,e,t);i.layers=this.layers,this.add(i);let a=new Tf(rp,ip,e,t);a.layers=this.layers,this.add(a);let o=new Tf(rp,ip,e,t);o.layers=this.layers,this.add(o);let s=new Tf(rp,ip,e,t);s.layers=this.layers,this.add(s);let c=new Tf(rp,ip,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},op=class extends Tf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),cp=`[^\\[\\]\\.:\\/]`,lp=`((?:WC+[\\/:])*)`.replace(`WC`,cp),up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cp),dp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cp),fp=RegExp(`^`+lp+`([^\\[\\]:\\/]+)?`+up+dp+`$`),pp=[`material`,`materials`,`bones`,`map`],mp=[`__proto__`,`constructor`,`prototype`],hp=class{constructor(e,t,n){let r=n||gp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sp,``)}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mp.includes(r)||mp.includes(n.objectIndex)||mp.includes(i)||mp.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gp.Composite=hp,gp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gp.prototype.GetterByBindingType=[gp.prototype._getValue_direct,gp.prototype._getValue_array,gp.prototype._getValue_arrayElement,gp.prototype._getValue_toArray],gp.prototype.SetterByBindingTypeAndVersioning=[[gp.prototype._setValue_direct,gp.prototype._setValue_direct_setNeedsUpdate,gp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_array,gp.prototype._setValue_array_setNeedsUpdate,gp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_arrayElement,gp.prototype._setValue_arrayElement_setNeedsUpdate,gp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_fromArray,gp.prototype._setValue_fromArray_setNeedsUpdate,gp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],me=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},me.prototype.isMatrix2=!0;function _p(e,t,n,r){let i=vp(r);switch(n){case I:return e*t;case ht:case gt:return e*t/i.components*i.byteLength;case _t:case vt:return e*t*2/i.components*i.byteLength;case dt:return e*t*3/i.components*i.byteLength;case ft:case yt:return e*t*4/i.components*i.byteLength;case bt:case xt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case St:case Ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tt:case en:return Math.max(e,16)*Math.max(t,8)/4;case wt:case Et:return Math.max(e,8)*Math.max(t,8)/2;case tn:case nn:case an:case on:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rn:case sn:case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case un:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case bn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Cn:case wn:case Tn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case En:case er:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tr:case nr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vp(e){switch(e){case et:case tt:return{byteLength:1,components:1};case rt:case nt:case ot:return{byteLength:2,components:1};case st:case ct:return{byteLength:2,components:4};case at:case it:case P:return{byteLength:4,components:1};case ut:case F:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function yp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},xp=class extends ia{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new td(5,5,5),i=new fd({name:`CubemapFromEquirect`,uniforms:id(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new yl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Te),new ap(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ap(1,10,null),this._boxMesh=new yl(new td(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cp(e,t,n){return new xp(e,{minFilter:Ee,generateMipmaps:t,type:ot,colorSpace:fr,depthBuffer:n})}function wp(e,t,n){return new fd({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tp(e){return wp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ep(e){return wp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var em=256,tm=256,nm=512,rm=class{constructor(e){this._cubeMapGenerator=new Sp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(li(6/i),16),em),o=Math.min(2*a,tm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cp(a,!1,!1),n.texture.minFilter=Te);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=im());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(li(n),tm),nm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function im(){return wp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},am={basic:{uniforms:ad([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:ad([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:ad([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:ad([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:ad([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:ad([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:ad([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:ad([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:ad([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:ad([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:ad([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:ad([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:ad([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};am.physical={uniforms:ad([am.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var om={r:0,b:0,g:0},sm=new sa,cm=new H;cm.set(-1,0,0,0,1,0,0,0,1);function lm(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new rm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(om,cd(e)),n.buffers.color.setClear(om.r,om.g,om.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new yl(new td(1,1,1),new fd({name:`BackgroundCubeMaterial`,uniforms:id(am.backgroundCube.uniforms),vertexShader:am.backgroundCube.vertexShader,fragmentShader:am.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cm),l.material.toneMapped=U.getTransfer(i.colorSpace)!==mr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new yl(new nd(2,2),new fd({name:`BackgroundMaterial`,uniforms:id(am.background.uniforms),vertexShader:am.background.vertexShader,fragmentShader:am.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=U.getTransfer(i.colorSpace)!==mr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function um(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function dm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bc,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mm=256,hm=3,gm=20,_m=256,vm=16,ym=3,bm=new V,xm=new W,Sm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xm));let h=new ap(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mm,li(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cp(e,!1,!1),n=Math.log2(e)-hm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cm(),this._integrationMaterial=wm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ym)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_m*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tm());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Cm(){return wp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wm(){return wp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tm(){return wp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Em(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new xp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function eh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Er(`WebGLRenderer: `+e+` extension not supported.`),t}}}function th(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?tc:ec)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function nh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function rh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function ih(e,t,n){let r=new WeakMap,i=new na;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new aa(h,p,m,u);g.type=P,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ah(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var oh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sh(e,t,n,r,i,a){let o=new ia(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gc;u.setAttribute(`position`,new nc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new nc([0,2,0,0,2,0],2));let d=new pd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new yl(u,d),p=new Ef(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ia(t,n,{type:ot,depthBuffer:!1,stencilBuffer:!1}),c=new ia(t,n,{type:ot,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tu(t,n),a===!0&&(l.format=mt,l.type=lt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},U.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=oh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ch=new ta,lh=new Tu(1,1),uh=new Eu(1),dh=new aa,fh=new oa,ph=new wu,mh=[],hh=[],gh=new Float32Array(16),_h=new Float32Array(9),vh=new Float32Array(4);function yh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mh[i];if(a===void 0&&(a=new Float32Array(i),mh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sh(e,t){let n=hh[t];n===void 0&&(n=new Int32Array(t),hh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ch(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2fv(this.addr,t),xh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bh(n,t))return;e.uniform3fv(this.addr,t),xh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4fv(this.addr,t),xh(n,t)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;vh.set(r),e.uniformMatrix2fv(this.addr,!1,vh),xh(n,r)}}function tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;_h.set(r),e.uniformMatrix3fv(this.addr,!1,_h),xh(n,r)}}function ng(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;gh.set(r),e.uniformMatrix4fv(this.addr,!1,gh),xh(n,r)}}function rg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2iv(this.addr,t),xh(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bh(n,t))return;e.uniform3iv(this.addr,t),xh(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4iv(this.addr,t),xh(n,t)}}function sg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2uiv(this.addr,t),xh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bh(n,t))return;e.uniform3uiv(this.addr,t),xh(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4uiv(this.addr,t),xh(n,t)}}function dg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dg(lh):ch,n.setTexture2D(t||a,i)}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fh,i)}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dg(uh):ph,n.setTextureCube(t||a,i)}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dh,i)}function gg(e){switch(e){case 5126:return Ch;case 35664:return wh;case 35665:return Th;case 35666:return Eh;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return rg;case 35667:case 35671:return ig;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return sg;case 36294:return cg;case 36295:return lg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return hg}}function _g(e,t){e.uniform1fv(this.addr,t)}function vg(e,t){let n=yh(t,this.size,2);e.uniform2fv(this.addr,n)}function yg(e,t){let n=yh(t,this.size,3);e.uniform3fv(this.addr,n)}function bg(e,t){let n=yh(t,this.size,4);e.uniform4fv(this.addr,n)}function xg(e,t){let n=yh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sg(e,t){let n=yh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cg(e,t){let n=yh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wg(e,t){e.uniform1iv(this.addr,t)}function Tg(e,t){e.uniform2iv(this.addr,t)}function Eg(e,t){e.uniform3iv(this.addr,t)}function e_(e,t){e.uniform4iv(this.addr,t)}function t_(e,t){e.uniform1uiv(this.addr,t)}function n_(e,t){e.uniform2uiv(this.addr,t)}function r_(e,t){e.uniform3uiv(this.addr,t)}function i_(e,t){e.uniform4uiv(this.addr,t)}function a_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i),o;bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dg(lh):ch;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i);bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fh,a[e])}function s_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i),o;bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dg(uh):ph;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i);bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dh,a[e])}function l_(e){switch(e){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return bg;case 35674:return xg;case 35675:return Sg;case 35676:return Cg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return r_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return c_}}var u_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}},d_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},f_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p_=/(\w+)(\])?(\[|\.)?/g;function m_(e,t){e.seq.push(t),e.map[t.id]=t}function h_(e,t,n){let r=e.name,i=r.length;for(p_.lastIndex=0;;){let a=p_.exec(r),o=p_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m_(n,l===void 0?new u_(s,e,t):new d_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f_(s),m_(n,e)),n=e}}}var g_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function __(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v_=37297,y_=0;function b_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var x_=new H;function S_(e){U._getMatrix(x_,U.workingColorSpace,e);let t=`mat3( ${x_.elements.map(e=>e.toFixed(4))} )`;switch(U.getTransfer(e)){case pr:return[t,`LinearTransferOETF`];case mr:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function C_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+b_(e.getShaderSource(t),r)}return i}var w_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},T_=new V;function E_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function e1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function t1(e){return e!==``}function n1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function a1(e){return e.replace(i1,o1)}function o1(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a1(n)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c1(e){return e.replace(s1,l1)}function l1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var d1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},f1={302:`ENVMAP_MODE_REFRACTION`},p1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return d1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t1).join(`
`),p=E_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t1).join(`
`)).length>0&&(g+=`
`)):(h=[u1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t1).join(`
`),g=[u1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=w_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=S_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(U.getLuminanceCoefficients(T_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${T_.x.toFixed(4)}, ${T_.y.toFixed(4)}, ${T_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t1).join(`
`)),o=a1(o),o=n1(o,n),o=r1(o,n),s=a1(s),s=n1(s,n),s=r1(s,n),o=c1(o),s=c1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=__(i,i.VERTEX_SHADER,v),x=__(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=C_(i,b,`vertex`),n=C_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g_(i,m),w=e1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var h1=0,g1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _1(e),t.set(e,n)),n}},_1=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};function v1(e,t,n,r,i,a){let o=new va,s=new g1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=am[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,nt=be&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,P=xe&&!!i.transmissionMap,ot=xe&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,I=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:U.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?dt.length-1:null,envMapSize:ae?dt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:xe,transmissionMap:P,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:P&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&U.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&U.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=am[t];n=ld.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b1),r.length>1&&r.sort(t||x1),i.length>1&&i.sort(t||x1)}}}function C1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S1,e.set(t,[i])):n>=r.length?(i=new S1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function T1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var E1=0;function e0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t0(e){let t=new w1,n=T1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new sa,o=new sa;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n0(e){let t=new t0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n0(e),t.set(n,[a])):r>=i.length?(a=new n0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],s0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],c0=new sa,l0=new V,u0=new V;function d0(e,t,n){let r=new mu,i=new B,a=new B,o=new na,s=new gd,c=new _d,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:i0,fragmentShader:a0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gc;m.setAttribute(`position`,new Es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new yl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ia(i.x,i.y,{format:_t,type:ot,minFilter:Te,magFilter:Te,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Tu(i.x,i.y,P),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Se,d.map.depthTexture.magFilter=Se}else l.isPointLight?(d.map=new xp(i.x),d.map.depthTexture=new Eu(i.x,at)):(d.map=new ia(i.x,i.y),d.map.depthTexture=new Tu(i.x,i.y,at)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Se,d.map.depthTexture.magFilter=Se);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l0.setFromMatrixPosition(l.matrixWorld),e.position.copy(l0),u0.copy(e.position),u0.add(o0[t]),e.up.copy(s0[t]),e.lookAt(u0),e.updateMatrixWorld(),n.makeTranslation(-l0.x,-l0.y,-l0.z),c0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ia(i.x,i.y,{format:_t,type:ot}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f0(e,t){let n=new function(){let t=!1,n=new na,r=null,i=new na(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ti[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new na().fromArray(ne),ae=new na().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xr(`canvas`)}function v(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pr:U.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[ye]:e.REPEAT,[be]:e.CLAMP_TO_EDGE,[xe]:e.MIRRORED_REPEAT},oe={[Se]:e.NEAREST,[Ce]:e.NEAREST_MIPMAP_NEAREST,[we]:e.NEAREST_MIPMAP_LINEAR,[Te]:e.LINEAR,[N]:e.LINEAR_MIPMAP_NEAREST,[Ee]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Er(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Se,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Ce:Se),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=nt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===mt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=_p(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=_p(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=rt(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=rt(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=nt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===mt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=rt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),tt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,et(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;tt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);tt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=et(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)tt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)tt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function et(e){return Math.min(i.maxSamples,e.samples)}function tt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(U.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&tt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=et(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(tt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function m0(e,t){return{convert:function(n,r=``){let i,a=U.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ed(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fd({vertexShader:h0,fragmentShader:g0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yl(new nd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v0=class extends ni{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new Tf;T.viewport=new na;let E=new Tf;E.viewport=new na;let D=[T,E],O=new op,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?mt:pt,a=_.stencil?lt:at);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ia(d.textureWidth,d.textureHeight,{format:ft,type:et,depthTexture:new Tu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ia(f.framebufferWidth,f.framebufferHeight,{format:ft,type:et,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ai*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new yp;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tf,o.layers.enable(n),o.viewport=new na,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ed,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},y0=new sa,b0=new H;b0.set(-1,0,0,0,1,0,0,0,1);function x0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w0=null;function T0(){return w0===null&&(w0=new ou(C0,16,16,_t,ot),w0.name=`DFG_LUT`,w0.minFilter=Te,w0.magFilter=Te,w0.wrapS=be,w0.wrapT=be,w0.generateMipmaps=!1,w0.needsUpdate=!0),w0}var E0=class{constructor(e={}){let{canvas:t=Sr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=et}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([yt,vt,gt]),g=new Set([et,at,rt,lt,st,ct]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=dr;let j=0,ee=0,M=null,te=-1,ne=null,re=new na,ie=new na,ae=null,oe=new W(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new na(0,0,ce,le),me=new na(0,0,ce,le),he=!1,ge=new mu,_e=new gu,ve=!1,ye=!1,be=new sa,xe=new V,Se=new na,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function tt(e,n){return t.getContext(e,n)}let nt,it,P,ut,F,I,dt,ft,pt,mt,ht,_t,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),N===null){let t=`webgl2`;if((N=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),R(`WebGLRenderer: `+e.message),e}function an(){nt=new eh(N),nt.init(),tn=new m0(N,nt),it=new fm(N,nt,e,tn),P=new f0(N,nt),it.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),ut=new rh(N),F=new y1,I=new p0(N,nt,P,F,it,tn,ut),dt=new Em(T),ft=new bp(N),nn=new um(N,ft),pt=new th(N,ft,ut,nn),mt=new ah(N,pt,ft,nn,ut),Tt=new ih(N,it,I),St=new pm(F),ht=new v1(T,dt,nt,it,nn,St),_t=new x0(T,F),bt=new C1,xt=new r0(nt),wt=new lm(T,dt,P,mt,p,s),Ct=new d0(T,mt,it),rn=new S0(N,ut,it,P),Et=new dm(N,nt,ut),en=new nh(N,nt,ut),ut.programs=ht.programs,T.capabilities=it,T.extensions=nt,T.properties=F,T.renderLists=bt,T.shadowMap=Ct,T.state=P,T.info=ut}m!==1009&&(w=new sh(m,t.width,t.height,o,r,i));let on=new v0(T,N);this.xr=on,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){on.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),w!==null&&w.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),I.dispose(),F.dispose(),dt.dispose(),mt.dispose(),pt.dispose(),nn.dispose(),rn.dispose(),ht.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,pn),on.removeEventListener(`sessionend`,mn),hn.stop()};function sn(e){e.preventDefault(),wr(`WebGLRenderer: Context Lost.`),E=!0}function cn(){wr(`WebGLRenderer: Context Restored.`),E=!1;let e=ut.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;an(),ut.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function ln(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ht.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=En(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=ft.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=xt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=St.init(this.clippingPlanes,ye))===!0&&St.setGlobalState(this.clippingPlanes,t),D!==null&&Ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new yp;hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,pn),on.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=xt.get(e,C.length),x.init(t),x.state.textureUnits=I.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,vr,t.reversedDepth),ye=this.localClippingEnabled,ve=St.init(this.clippingPlanes,ye),b=bt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,T.sortObjects)}gn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&wt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&St.beginShadows();let i=x.state.shadowsArray;if(Ct.render(i,e,t),ve===!0&&St.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);we&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),we&&wt.render(e),_n(b,e,t)}M!==null&&ee===0&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nn.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],I.setTextureUnits(x.state.textureUnits),ve===!0&&St.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=mt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&St.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ia(1,1,{generateMipmaps:!0,type:e?ot:et,minFilter:Ee,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:U.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&wt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&St.setGlobalState(T.clippingPlanes,r),yn(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=ht.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e,t,n,r,i){t.isScene!==!0&&(t=Ce),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:U.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;St.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Cn(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,I),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,I),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,I),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,I)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,I),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,I),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Tt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=T0()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&er(j,k),a&&r.fog===!0&&_t.refreshFogUniforms(j,a),_t.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}g_.upload(N,wn(v),j,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g_.upload(N,wn(v),j,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}function er(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(me).multiplyScalar(ue).round(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function tr(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ei(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=U._getDrawingBufferColorSpace(e),t.unpackColorSpace=U._getUnpackColorSpace()}};G.tonemapping_pars_fragment=G.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) { vec3 x = color * 0.86, k = max( x - 0.5, 0.0 ); return x - k + k / ( 1.0 + k * 1.8 ); }`);var ev=class{constructor(e,t){n(this,`gl`,void 0),n(this,`canvas`,void 0),n(this,`width`,1),n(this,`height`,1),n(this,`onLost`,()=>{}),n(this,`onRestored`,()=>{}),n(this,`ext`,void 0),this.canvas=e,this.gl=new E0({canvas:e,antialias:t,alpha:!1,stencil:!1,powerPreference:`high-performance`}),this.gl.info.autoReset=!1,this.gl.toneMapping=4,this.gl.toneMappingExposure=1,this.ext=this.gl.getContext().getExtension(`WEBGL_lose_context`),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.onLost()}),e.addEventListener(`webglcontextrestored`,()=>this.onRestored())}get maxTextureSize(){return this.gl.capabilities.maxTextureSize}get name(){let e=this.gl.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);return String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER))}applyTier(e){this.gl.toneMapping=e.toneMap?4:5}resize(e,t){this.width=Math.max(1,window.innerWidth),this.height=Math.max(1,window.innerHeight),this.gl.setPixelRatio(_(e,window.devicePixelRatio||1,t)),this.gl.setSize(this.width,this.height,!1)}loseContext(){this.ext?.loseContext()}restoreContext(){this.ext?.restoreContext()}},tv=class{constructor(e){n(this,`s`,void 0),this.s=e>>>0}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}};function nv(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function rv(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}var iv=1e4,av=e=>String(e).padStart(4,`0`);function ov(e){return nv(`bombora-daily-${rv(e)}`)%iv}function sv(e){return e===null||e===``?null:/^\d{1,9}$/.test(e)?Number(e):nv(e)%iv}var cv={early:{open:.13},late:{open:.4},double:{open:.16,hold:.18,again:.46}},lv=.3,uv=.44,dv=.07,fv=(e,t)=>e.again!==void 0&&t>e.open+(e.hold??.27)+dv?e.again:e.open,pv=(e,t)=>fv(e,t)+(e.hold??.27),mv=.05,hv=1.35,gv={takeoff:.1,pocket:.35,barrel:.55,shoulder:.85};function _v(e){return e<gv.takeoff?`Takeoff`:e<gv.pocket?`Pocket`:e<gv.barrel?`Barrel`:e<gv.shoulder?`Shoulder`:`Closeout`}function vv(e){let t=new tv(e^793173);return[[1.75,5.7,18.5,.75],[2.2,6.2,17.5,.85],[3.2,7.2,19.5,1]].map(([e,n,r,i],a)=>({index:a,height:e+t.range(-.1,.15),peel:n+t.range(-.2,.3),duration:r,barrel:i,open:a===0?uv:lv,last:a===2}))}function yv(e,t){let n=new tv(t^7999973),r=[`early`,`late`,`double`];for(let t=1;t+1<e.length;t+=2){let i=t+n.int(0,1),a=r.splice(i===1?0:n.int(0,r.length-1),1)[0];Object.assign(e[i],cv[a],{kind:a})}return e}function bv(e,t=`full`,n=2){let r=t===`class`?vv(e):xv(e);return n===1?r:yv(r,e)}function xv(e){let t=new tv(e^99282957),n=[];for(let e=0;e<8;e++){let r=e/7,i=e===7,a=i?3.5:o(1.75+1.45*r+t.range(-.1,.2),1.65,3.3),s=o(5.6+2.2*r+t.range(-.2,.35),5.4,9),c=i?1:o(.65+(a-1.5)*.25,0,1);n.push({index:e,height:a,peel:s,duration:i?25:e===0?19.5:t.range(16.5,19),barrel:c,open:e===0?uv:lv,last:i})}return n}var Sv=()=>({h:1.6,sb:-9,lead:0,hollow:0,calling:!1,z0:40,t:-9,p:0,x0:0,flow:0});function Cv(e,t,n,r){let i=o(t/e.duration,0,1),a=c(-6,.5,t),l=1-.7*c(e.duration,e.duration+5,t);r.t=t,r.p=i,r.h=e.height*hv*s(.55,1,a)*l,r.sb=r.x0+function(e,t){let n=e.duration*gv.shoulder,r=Math.max(0,t-n);return e.peel*t-9+5.5*r*r}(e,t);let u=fv(e,i),d=pv(e,i),f=c(u,u+.1,i)*(1-c(d,d+dv,i));return r.calling=e.barrel>0&&i>u-mv&&i<d-.05,r.hollow=o(.25+.75*e.barrel*f,0,1),r.lead=10*f*(e.barrel>0),r.z0=t<0?-t*n:0,r}var wv=[[.1,-.995,.16,46],[-.42,-.907,.075,21],[.55,-.835,.04,11.5],[-.8,-.6,.022,6.3],[.24,-.97,.012,3.7],[.86,-.51,.008,2.3],[-.62,-.785,.005,1.55],[.97,.24,.0035,1.05]],Tv=.75,Ev=Math.PI*2,ey=9.81,ty=wv.map(e=>Ev/e[3]),ny=ty.map(e=>Math.sqrt(ey*e)),ry={x:0,y:0,z:0};function iy(e,t,n,r){let i=0,a=0,o=0,s=t-r;for(let t=0;t<4;t++){let r=wv[t],c=ty[t]*(r[0]*e+r[1]*s)-ny[t]*n,l=Math.cos(c);i+=r[0]*r[2]*Tv*l,o+=r[1]*r[2]*Tv*l,a+=r[2]*Math.sin(c)}ry.x=i,ry.y=a,ry.z=o}function ay(e,t,n,r){let i=e,a=t;for(let o=0;o<3;o++)iy(i,a,n,r),i=e-ry.x,a=t-ry.z;return iy(i,a,n,r),ry.y}var oy=(e,t)=>{let n=o(e,0,90);return t.z0+.0022*n*n},sy=(e,t)=>1-c(-2.5+t.lead,5+t.lead,e),cy=(e,t)=>1-c(s(-11,-17,t.hollow)+t.lead*.5,s(-3.5,-8,t.hollow)+t.lead*.5,e),ly=e=>1-c(5,46,e),uy=e=>s(1,.3,c(12,95,e))*(1-c(110,195,e))*c(-74,-40,e),dy=(e,t)=>t.h*s(3.4,s(1.95,1.3,t.hollow),ly(e)),fy=1/(1-Math.sqrt(1-.992*.992));function py(e,t,n){let r=e-n.sb,i=ly(r),a=n.h*uy(r),o=oy(r,n)-t,l=dy(r,n),u;if(o>=0){let e=Math.min(o/l,1),t=Math.cos(e*Math.PI*.5),r=(1-e)*.992;u=s(t*t,(1-Math.sqrt(1-r*r))*fy,i*s(.62,.96,n.hollow))}else{let e=o/(n.h*2);u=Math.exp(-e*e)}let d=(o-l*1.1)/(l*.75),f=a*u-.1*a*i*Math.exp(-d*d),p=cy(r,n);if(p<=0)return f;let m=(o-n.h*.55)/(+n.h+1.3);return s(f,a*.5*s(1,.4,1-c(-60,-14,r))*Math.exp(-m*m),p)}function my(e,t,n,r){return py(e,t,r)+ay(e,t,n,r.flow)}function hy(e,t,n,r,i){let a=.08,o=(my(e+a,t,n,r)-my(e-a,t,n,r))/(2*a),s=(my(e,t+a,n,r)-my(e,t-a,n,r))/(2*a),c=1/Math.hypot(o,1,s);return i.x=-o*c,i.y=c,i.z=-s*c,i}function gy(e,t,n,r){let i=.08,a=(py(e+i,t,n)-py(e-i,t,n))/(2*i),o=(py(e,t+i,n)-py(e,t-i,n))/(2*i),s=1/Math.hypot(a,1,o);return r.x=-a*s,r.y=s,r.z=-o*s,r}function _y(e,t){return cy(e,t)>.5?`whitewater`:t.hollow>.6&&sy(e,t)>.72?`barrel`:e<14?`pocket`:e<34?`shoulder`:`flat`}var vy=(e,t)=>{let n=e-t.lead*.8;return n>=3&&n<14},yy=e=>1-.8*c(9,34,e),by=(e,t,n,r,i=2)=>`${e}?code=${av(t)}${n===`class`?`&mode=class`:``}&beat=${Math.round(r)}${i>1?`&set=${i}`:``}`;function xy(e){let t=e.get(`code`)??``,n=e.get(`beat`)??``;return!/^\d{4}$/.test(t)||Number(t)>=1e4?null:{seed:Number(t),mode:e.get(`mode`)===`class`?`class`:`full`,beat:/^\d{1,7}$/.test(n)?Number(n):0,set:e.has(`set`)?2:1}}var Sy={farOut:`Too far out on the shoulder. Slow down`,foam:`Too close to the foam. Pump`,stalling:`Pump before you stall`,ahead:`Too far ahead of the barrel. Slow down`,noTuck:`The lip is coming down. Hold on`},Cy={farOut:`You stayed too far out on the shoulder. Slow down first.`,foam:`You dropped back into the foam. Pump to get ahead.`,stalling:`You stalled. Pump low on the wave to keep moving.`,ahead:`You were too far ahead as it opened. Slow down first.`,noTuck:`The lip came down on you. Hold the tuck as it opens.`,stoodUp:`You stood up inside. Keep the tuck held.`,wall:`You hit the wall inside. Steer in small taps.`},wy=4,Ty=[{id:`pump`,name:`Pump`,goal:`Three pumps in a row`,limit:25,need:3,unit:`times`,wave:{height:2.6,peel:5,duration:26,barrel:0,open:.3},pass:`Every pump adds speed.`,miss:`Pump only when the meter lights up, low on the wave.`},{id:`carve`,name:`Carve`,goal:`Hold a turn for one second`,limit:20,need:1,unit:`seconds`,wave:{height:1.9,peel:5.8,duration:26,barrel:0,open:.3},pass:`Longer turns score more.`,miss:`Hold the turn. Do not tap it.`},{id:`pocket`,name:`Pocket`,goal:`Three seconds in the pocket`,limit:25,need:3,unit:`seconds`,start:14,aim:`Pocket`,wave:{height:1.9,peel:6,duration:26,barrel:0,open:.3},pass:`The wave pushes hardest here.`,miss:`Slow down until the arrow at the top is under Pocket.`},{id:`launch`,name:`Launch`,goal:`Land one air`,limit:20,need:1,unit:`times`,wave:{height:1.9,peel:5.8,duration:26,barrel:0,open:.3},pass:`Spin or grab next time for more points.`,miss:`Pump, climb, then launch at the top.`},{id:`barrel`,name:`Barrel`,goal:`Get in the barrel and out again`,limit:25,need:1,unit:`times`,aim:`Barrel`,wave:{height:2,peel:5.8,duration:17,barrel:.8,open:.18},pass:`Slow down inside to go deeper. It pays more, and shuts sooner.`,miss:`Slow down as it opens, then hold the tuck.`},{id:`exit`,name:`Exit`,goal:`Ride off over the top`,limit:25,need:1,unit:`times`,wave:{height:1.9,peel:5.8,duration:11,barrel:0,open:.3},pass:`A clean exit keeps your score safe.`,miss:`Hold the climb when the prompt says exit.`}],Ey=e=>Ty.find(t=>t.id===e),e2=.9,t2=class{constructor(e,t){n(this,`lesson`,void 0),n(this,`spec`,void 0),n(this,`done`,0),n(this,`passed`,!1),n(this,`after`,0),n(this,`turn`,0),n(this,`since`,9),n(this,`up`,!1),n(this,`lasted`,{}),this.lesson=Ey(e);let r=new tv(t^124240),i=this.lesson.wave;this.spec={...i,index:0,height:i.height+r.range(-.08,.12),peel:i.peel+r.range(-.2,.2),last:!1}}watch(e,t,n){if(this.passed)return this.after+=t,this.after>=e2;let r=e.state===`RIDE`,i=t=>e.events.some((e,r)=>r>=n&&e.type===t);switch(this.lesson.id){case`pump`:this.since+=t,(e.state===`WIPEOUT`||this.since>1&&(i(`EARLY`)||i(`LATE`)||i(`TOO HIGH`)))&&(this.done=0),i(`PUMP`)&&(this.done++,this.since=0);break;case`carve`:{let n=r&&Math.abs(e.surfer.rail)>.25&&e.surfer.face>0&&e.surfer.face<1.2?Math.sign(e.surfer.rail):0;this.done=n!==0&&n===this.turn?this.done+t:0,this.turn=n;break}case`pocket`:e.state!==`AIR`&&(this.done=r&&vy(e.surfer.r,e.wave)?this.done+t:0);break;case`launch`:i(`AIR`)&&(this.done=1);break;case`barrel`:i(`BARREL EXIT`)&&(this.done=1);break;case`exit`:i(`CLEAN EXIT`)&&(this.done=1)}let a=this.fault(e);a&&(this.lasted[a]=(this.lasted[a]??0)+(a===`noTuck`?5*t:t));for(let t=n;t<e.events.length;t++){let n=this.fell(e.events[t].cause);n&&(this.lasted[n]=(this.lasted[n]??0)+60)}return this.done=o(this.done,0,this.lesson.need),this.passed=this.done>=this.lesson.need-1e-6,!this.passed&&e.time>=this.lesson.limit}fault(e){if(this.passed||e.state!==`RIDE`)return null;let t=e.cue;return this.lesson.id===`pocket`?t===`fallBack`?`farOut`:e.surfer.speed<wy?`stalling`:t===`run`?`foam`:null:this.lesson.id===`barrel`?t===`slow`?`ahead`:t===`tuck`?`noTuck`:e.surfer.speed<wy?`stalling`:t===`run`?`foam`:null:null}fell(e){return this.lesson.id!==`pocket`&&this.lesson.id!==`barrel`?null:e===`lip`?`noTuck`:e===`stoodUp`?`stoodUp`:e===`wall`?`wall`:e===`slow`?`stalling`:e===`caught`||e===`shut`?`foam`:null}says(e){let t=this.fault(e);return(t&&Sy[t])??null}get verdict(){if(this.passed)return this.lesson.pass;let e=null;for(let t of Object.keys(this.lasted))(!e||this.lasted[t]>this.lasted[e])&&(e=t);return e?Cy[e]:this.lesson.miss}aim(e){return!this.passed&&e.wave.t<2&&(e.state===`TAKEOFF`||e.state===`RIDE`)?this.lesson.aim??null:null}cue(e,t){if(e.state!==`RIDE`||this.passed)return t;let{face:n,heading:r}=e.surfer;switch(this.lesson.id){case`pump`:return e.pumpCooled&&n<1.05&&n>(r<-.1?.5:.6)?`pump`:n<.6&&r>-.1?`drop`:n>1.25&&r<0?`climb`:null;case`carve`:return n>.8?this.up=!0:n<.12&&(this.up=!1),this.up?`climb`:`drop`;case`pocket`:return e.surfer.r+(e.surfer.vx-e.spec.peel)>13?`fallBack`:e.surfer.r<5?`run`:null;case`exit`:return t===`launch`?null:t;default:return t}}},n2=`bombora.save`,r2=()=>({version:1,best:0,bestGrade:``,classBest:0,classGrade:``,lastScore:0,lastSeed:0,daily:{},codes:{},lessons:[],sessions:[],onboarded:!1,noHomeCard:!1,settings:{quality:`auto`,sfx:.8,music:.4,muted:!0,reducedMotion:`auto`,assist:!1,touch:`auto`}}),i2=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,a2=(e,t,n)=>`${t}-${av(e)}${n>1?`-${n}`:``}`,o2=(e,t)=>Math.min(1,Math.max(0,i2(e,t))),s2=class e{constructor(t=e.browserStore()){n(this,`data`,void 0),n(this,`store`,void 0),this.store=t,this.data=this.load()}static browserStore(){try{return globalThis.localStorage??null}catch{return null}}load(){let e=r2();try{let t=this.store?.getItem(n2);if(!t)return e;let n=JSON.parse(t);if(!n||n.version!==1)return e;let r=n.settings??{},i=r.quality;return{version:1,best:i2(n.best,0),bestGrade:typeof n.bestGrade==`string`?n.bestGrade:``,classBest:i2(n.classBest,0),classGrade:typeof n.classGrade==`string`?n.classGrade:``,lastScore:i2(n.lastScore,0),lastSeed:i2(n.lastSeed,0),daily:n.daily&&typeof n.daily==`object`?n.daily:{},codes:n.codes&&typeof n.codes==`object`?n.codes:{},lessons:Array.isArray(n.lessons)?Ty.map(e=>e.id).filter(e=>n.lessons.includes(e)):[],sessions:Array.isArray(n.sessions)?n.sessions.filter(e=>typeof e==`string`).slice(-30):[],onboarded:n.onboarded===!0,noHomeCard:n.noHomeCard===!0,settings:{quality:i===`high`||i===`mid`||i===`low`||i===`potato`?i:`auto`,sfx:o2(r.sfx,e.settings.sfx),music:o2(r.music,e.settings.music),muted:r.muted!==!1,reducedMotion:r.reducedMotion===`on`||r.reducedMotion===`off`?r.reducedMotion:`auto`,assist:r.assist===!0,touch:r.touch===`on`||r.touch===`off`?r.touch:`auto`}}}catch{return e}}write(){try{this.store?.setItem(n2,JSON.stringify(this.data))}catch{}}bestOn(e,t,n=2){return i2(this.data.codes[a2(e,t,n)],0)}passed(e){this.data.lessons.includes(e)||(this.data.lessons.push(e),this.write())}noteSession(e){this.data.sessions.push(e),this.data.sessions.length>30&&this.data.sessions.shift(),this.write()}resetLessons(){this.data.lessons.length=0,this.write()}record(e,t,n,r,i=`full`,a=2){let o=this.data;o.lastScore=e,o.lastSeed=n;let s=e>(i===`class`?o.classBest:o.best);s&&i===`class`?(o.classBest=e,o.classGrade=t):s&&(o.best=e,o.bestGrade=t);let c=a2(n,i,a),l=this.bestOn(n,i,a);delete o.codes[c],o.codes[c]=Math.max(l,e);let u=Object.keys(o.codes);for(;u.length>100;)delete o.codes[u.shift()];if(r){o.daily[r]=Math.max(o.daily[r]??0,e);let t=Object.keys(o.daily).sort();for(;t.length>30;)delete o.daily[t.shift()]}return this.write(),s}},q={gravity:9.81,slope:.4,drag:.055,trim:1.13,turnRate:2.7,climbMax:1.3,dropMax:.9,cutbackBite:.45,railIn:9,railOut:7,railDrag:.22,catchUp:8,pumpGain:2.5,pumpWindow:.25,pumpCooldown:.55,pumpZone:[.6,1.12],pumpTop:.33,kickOutFrom:.7,exitFrom:.78,stall:5.5,tuckSpot:7.5,tubeTrim:.91,tubePush:.98,tubeRound:1.5,airGravity:8.2,airMinSpeed:4.6,jumpHold:2.2,jumpTap:.65,lift:11,liftSpeed:7.4,liftHeading:.95,cleanLip:.1,cleanFloat:.2,airYawRate:400*d,airRollRate:420*d,landAssist:.8,landYaw:20*d,landRoll:25*d,maxSpeed:17},c2=()=>({pumpPressed:9,pumpHeld:!1,pumpCool:0,lastPumpFace:0,pumpResult:0,jumpBuffer:9,jumpHeld:!1,floatTime:0,overLip:!1});function l2(e,t){e.r=e.x-t.sb,e.face=(oy(e.r,t)-e.z)/dy(e.r,t)}var u2=e=>e>=q.pumpZone[0]&&e<=q.pumpZone[1];function d2(e,t,n){if(t*e<=0)return 1;if(e>0)return 1-c(q.climbMax-.35,q.climbMax,e);let r=c(.85,1.25,n),i=s(q.dropMax,.2,r);return 1-c(i-.3,i,-e)*s(1-q.cutbackBite,1,r)}function f2(e,t,n,r,i,a,d,f){l2(e,r),t.pumpResult=0;let p=.12,m=(py(e.x,e.z+p,r)-py(e.x,e.z-p,r))/(2*p),h=(py(e.x+p,e.z,r)-py(e.x-p,e.z,r))/(2*p),g=m/Math.sqrt(1+m*m),_=h/Math.sqrt(1+h*h),v=sy(e.r,r),y=+!!n.right-!!n.left;e.rail=l(e.rail,y,y===0?q.railOut:q.railIn,f);let b=c(1,5,e.speed),x=q.turnRate*b*(a?.45:n.tuck?.75:1);e.heading+=e.rail*x*d2(e.heading,e.rail,e.face)*f;let S=!a&&y>=0&&p2(t)&&e.face<1.15;if(S)e.heading=Math.max(e.heading,l(e.heading,q.liftHeading,7,f));else if(y===0){let t=o((e.face-.56)*1.3,-.45,.6);e.heading+=u(t-e.heading)*(1-Math.exp(-(a?1.2:2.1)*f))}a&&(e.heading=o(e.heading,-.5,.5)),e.heading=u(e.heading);let C=Math.cos(e.heading),w=Math.sin(e.heading);if(n.pump&&!t.pumpHeld?t.pumpPressed=0:t.pumpPressed+=f,t.pumpHeld=n.pump,t.pumpCool-=f,t.pumpCool<=0&&t.pumpPressed<=q.pumpWindow){if(u2(e.face)){let n=Math.abs(e.face-t.lastPumpFace)>.02||t.pumpCool<-1.2?1:.4,r=q.pumpGain*n*(.45+.55*yy(e.r));e.speed+=r*o((q.maxSpeed-e.speed)/7,0,1),t.pumpCool=q.pumpCooldown,t.pumpPressed=9,t.lastPumpFace=e.face,t.pumpResult=1,e.pumpFx=1}else t.pumpPressed+f>q.pumpWindow&&e.face>=q.pumpTop?(t.pumpPressed=9,t.pumpResult=e.face<q.pumpZone[0]==e.heading<0?-2:-3):e.face<q.pumpTop&&(e.speed*=.86,t.pumpCool=q.pumpCooldown,t.pumpPressed=9,t.pumpResult=-1)}e.pumpFx=Math.max(0,e.pumpFx-f*2.6);let T=1-c(1,1.6,e.face),E=yy(e.r)*T*(.55+.45*ly(e.r))*(n.pump?1.08:1),D=i*q.trim*(a?n.pump?q.tubePush:s(q.tubePush,q.tubeTrim,c(3,7,e.r)):1),O=q.drag*D*D*E*Math.max(0,.35+.65*C);O-=q.drag*e.speed*e.speed,O-=q.gravity*q.slope*(g*w+_*C),O-=Math.abs(e.rail)*q.railDrag*e.speed*(.35+.65*Math.abs(w)),n.stall?O-=q.stall*c(2.4,6,e.speed):n.tuck&&!a&&(O+=r.calling?-q.stall*c(q.tuckSpot,q.tuckSpot+2.5,e.r)*c(2.8,4.5,e.speed):.35),!a&&!n.stall&&(O+=q.catchUp*(1-c(-1,5,e.r))*(1-c(D,D*1.25,e.speed))),S&&(O+=q.lift*(1-c(q.liftSpeed-1.5,q.liftSpeed,e.speed))),e.speed=o(e.speed+O*f,0,q.maxSpeed);let k=1/Math.sqrt(1+m*m);if(e.vx=e.speed*C,e.vz=e.speed*w*k,e.vz+=3.2*c(.92,1.7,e.face),a){let t=Math.sin(d*2.3)*.55+Math.sin(d*3.9+1.3)*.35;e.vz+=t*.75,e.vz+=q.tubeRound*(c(.95,1.25,e.face)-(1-c(.2,.42,e.face)))}e.x+=e.vx*f,e.z+=e.vz*f,l2(e,r),t.overLip=!1;let A=r.p>q.kickOutFrom&&(v<=.12||e.heading>.95&&e.speed>3&&v<.6)||r.p>q.exitFrom&&n.right&&!a;e.face<.05&&!A?(e.z=oy(e.r,r)-.05*dy(e.r,r),e.heading=l(e.heading,Math.min(e.heading,.05),7,f),t.floatTime+=f,t.overLip=v>.12,t.floatTime>.9&&(e.heading-=3*f),l2(e,r)):e.face>.16&&(t.floatTime=0),e.y=my(e.x,e.z,d,r),e.crouch=l(e.crouch,n.tuck?1:o(.25+e.pumpFx*.7+Math.abs(e.rail)*.35,0,1),9,f),n.jump&&!t.jumpHeld?t.jumpBuffer=0:t.jumpBuffer+=f,t.jumpHeld=n.jump}var p2=e=>e.jumpBuffer<(e.jumpHeld?q.jumpHold:q.jumpTap),m2=e=>e.speed-3*Math.max(0,e.face-.05),h2=(e,t,n)=>p2(t)&&e.face<.24&&e.speed>q.airMinSpeed&&(e.heading>14*d||t.floatTime>0)&&e.heading<150*d&&cy(e.r,n)<.3,g2=e=>e.jumpBuffer<=q.cleanLip&&e.floatTime<q.cleanFloat;function _2(e,t=!1){let n=Math.max(Math.sin(e.heading),.35);e.vy=o(2.1+e.speed*n*.74+(t?.8:0),4.4,9.8),e.vx=Math.max(e.speed*Math.cos(e.heading),e.speed*.72),e.vz=-.55,e.airYaw=e.heading,e.airRoll=0}var v2=()=>({yawInput:0,rollInput:0,clean:!1,time:0,grabTime:0,apex:0}),y2=(e,t)=>{let n=e-Math.PI*Math.round(e/Math.PI);return{yaw:Math.abs(n),roll:Math.abs(u(t))}};function b2(e,t,n,r,i,a){t.time+=a,e.vy-=q.airGravity*a,e.x+=e.vx*a,e.y+=e.vy*a,e.z+=e.vz*a,e.vx=l(e.vx,Math.max(e.vx*.9,4),.4,a);let o=e.vy<0&&e.y-my(e.x,e.z,i,r)<q.landAssist,s=o?0:+!!n.right-!!n.left,c=o?0:+!!n.spinRight-!!n.spinLeft,u=1-Math.exp(-(o?11:5.5)*a);s===0?e.airYaw+=(Math.PI*Math.round(e.airYaw/Math.PI)-e.airYaw)*u:(e.airYaw+=s*q.airYawRate*a,t.yawInput+=s*q.airYawRate*a),c===0?e.airRoll+=(2*Math.PI*Math.round(e.airRoll/(2*Math.PI))-e.airRoll)*u:(e.airRoll+=c*q.airRollRate*a,t.rollInput+=c*q.airRollRate*a),e.grab=n.tuck,n.tuck&&(t.grabTime+=a),e.crouch=l(e.crouch,n.tuck?1:.55,10,a),e.rail=l(e.rail,0,5,a),e.heading=0,l2(e,r);let d=my(e.x,e.z,i,r);if(t.apex=Math.max(t.apex,e.y-d),t.time<.12||e.y>d)return`none`;e.y=d;let f=y2(e.airYaw,e.airRoll),p=f.yaw<=q.landYaw&&f.roll<=q.landRoll&&cy(e.r,r)<.6;return e.speed=Math.max(4,Math.hypot(e.vx,e.vz)*(p?.97:.4)),e.heading=-.15,e.airYaw=0,e.airRoll=0,e.grab=!1,e.crouch=1,p?`clean`:`bad`}var x2=class{constructor(){n(this,`climbing`,!0),n(this,`pumpTick`,0),n(this,`lipCount`,0),n(this,`wave`,-1),n(this,`spin`,0)}update(e,t){t.left=t.right=t.pump=t.stall=t.jump=t.tuck=t.spinLeft=t.spinRight=t.reset=!1,e.waveIndex!==this.wave&&(this.wave=e.waveIndex,this.climbing=!1,this.lipCount=0);let n=e.surfer,r=e.wave;switch(this.pumpTick=(this.pumpTick+1)%20,e.state){case`PADDLE`:t.pump=!0,t.jump=e.takeoffOpen&&n.face<.62;return;case`AIR`:n.vy>1.2&&this.spin>0&&(t.left=!0),t.tuck=n.vy<2.5&&n.vy>-1.5,this.climbing=!1;return;case`BARREL`:t.tuck=!0,this.steer(n.face>.68?.22:n.face<.5?-.25:0,n.heading,t),t.stall=n.r>5.5&&r.p<pv(e.spec,r.p)-.07,t.pump=n.r<0||r.p>pv(e.spec,r.p)-.05;return;case`RIDE`:break;default:return}if(r.p>q.exitFrom){t.right=!0;return}let i=e.section;if(e.spec.barrel>0&&r.p>fv(e.spec,r.p)-.03&&r.p<pv(e.spec,r.p)-.01){t.tuck=r.hollow>.55&&n.r<13,t.stall=n.r>7&&n.speed>3.5,t.pump=n.r<1&&this.pumpTick<10,this.steer(n.face>.7?.25:n.face<.5?-.3:0,n.heading,t);return}this.climbing&&n.face<.2&&(this.climbing=!1,this.lipCount++),!this.climbing&&n.face>.8&&(this.climbing=!0);let a=cy(n.r+2,r)>.1;t.pump=n.face>.62&&n.face<1.1&&this.pumpTick<8,n.r>20&&n.speed>4&&(t.stall=!0),this.climbing?(this.steer(a?.5:.95,n.heading,t),(i===`Shoulder`||this.lipCount%2==1)&&n.speed>6.2&&r.p<.74&&n.face<.23&&n.heading>.3&&(t.jump=!0,this.spin=+(n.speed>7.5))):this.steer(-.75,n.heading,t)}steer(e,t,n){let r=e-t;r>.12?n.right=!0:r<-.12&&(n.left=!0)}},S2=class{constructor(){n(this,`fov`,55),n(this,`tube`,0),n(this,`underwater`,0),n(this,`px`,0),n(this,`py`,3),n(this,`pz`,-10),n(this,`lx`,10),n(this,`ly`,1),n(this,`lz`,0),n(this,`roll`,0),n(this,`shake`,0),n(this,`kick`,0),n(this,`tip`,0),n(this,`rush`,0),n(this,`frozenX`,0),n(this,`cut`,!0),n(this,`inside`,!1),n(this,`out`,0)}snap(){this.cut=!0}bump(e){this.shake=Math.min(1,this.shake+e)}lean(e){this.tip=o(this.tip+e,-.12,.12)}punch(e){this.kick=Math.max(this.kick,e)}update(e,t,n,r,i,a,u,d,f){let p=oy(t.r,n),m=dy(t.r,n),h=my(t.x,t.z,a,n),g,_,v,y,b,x,S=58,C=6,w=0;if(r===`TITLE`||r===`RESULTS`||r===`LOADING`){let e=Math.sin(a*.13);g=n.sb+9+e*.6,v=p-m-3.4,_=2.5+.2*Math.sin(a*.21),y=g+10,x=v-6.2+e*.7,b=_+.35,S=56,C=3}else{let e=r===`AIR`,i=e?8.6:s(7,6.2,o(t.speed/12,0,1)),a=r===`PADDLE`?t.z-3.4:Math.min(t.z-1.9,p-m*1.02-1.3);g=t.x-i,v=e?s(a,t.z-.6,.75):a+.5,_=e?h*.45+3.1:s(h,t.y,.5)*.55+2.45,y=t.x+10,b=e?s(h,t.y,.6)+.3:s(t.y,n.h*.4,.45)+.35,x=e?t.z-3.6:s(t.z,p-m*.5,.5)-1.5,r===`PADDLE`&&(x=t.z+5,b=.9,_=t.y+2.1,C=5),d||(S+=10*c(6,13,t.speed)+4*this.rush),w=o(t.rail*.07+Math.sin(t.heading)*.035,-.1,.1),r===`WIPEOUT`&&(this.frozenX===0&&(this.frozenX=this.px),g=this.frozenX+Math.min(3,t.poseTime*3),v=a-1.5,_=2.6,y=t.x+1,b=t.y+.4,x=t.z,C=4,w=0)}r!==`WIPEOUT`&&(this.frozenX=0);let T=t.r-n.lead,E=r===`RIDE`&&t.y<n.h*.62,D=this.inside;this.inside=r===`BARREL`||E&&(D?T<4.5:this.out<=0&&n.calling&&t.crouch>.8&&T<3.4),this.out=D&&!this.inside?1.2:this.out-u;let O=+!!this.inside;if(this.tube=l(this.tube,O,d?12:O?7.5:6,u),this.cut)this.cut=!1,this.px=g,this.py=_,this.pz=v,this.lx=y,this.ly=b,this.lz=x,this.fov=S,this.roll=0,this.tube=O;else{let e=r===`WIPEOUT`||r===`TITLE`||r===`RESULTS`?0:t.vx*u;this.px=l(this.px+e,g,C,u),this.py=l(this.py,_,C*.8,u),this.pz=l(this.pz,v,C*.75,u),this.lx=l(this.lx+e,y,C,u),this.ly=l(this.ly,b,C*.8,u),this.lz=l(this.lz,x,C*.8,u),this.fov=l(this.fov,S,3,u),this.roll=l(this.roll,w,5,u)}this.kick=l(this.kick,0,7,u),this.tip=l(this.tip,0,5.5,u);let k=this.px,A=this.py,j=this.pz,ee=this.lx,M=this.ly,te=this.lz,ne=this.fov+(d?0:this.kick);if(this.tube>.002){let e=c(0,1,this.tube),r=d?0:Math.sin(a*2.6)*.03,l=p-m*.74;k=s(k,i.x-2.7,e),A=s(A,o(i.y+.35,1,n.h*.56)+r,e),j=s(j,s(i.z,l,.35)-.55,e),ee=s(ee,i.x+8,e),M=s(M,n.h*.4,e),te=s(te,p-m*.86+t.heading*1.2,e),ne=s(ne,82,e)}if(this.shake>.001){if(!d){let e=this.shake*this.shake*.16;k+=Math.sin(a*61)*e,A+=Math.sin(a*53+1)*e,j+=Math.sin(a*47+2)*e}this.shake=l(this.shake,0,4.5,u)}let re=my(k,j,a,n),ie=re+s(.75,.35,this.tube);this.underwater=o((re+.02-A)*6,0,1),A<ie&&(A=ie),e.position.set(k,A,j),e.up.set(0,1,0),e.lookAt(ee,M,te),d||e.rotateZ(-(this.roll+this.tip)*(1-this.tube*.5));let ae=f<1.5?Math.atan(Math.tan(ne*Math.PI/360)*Math.min(1.18,1.5/f))*(360/Math.PI):ne;(Math.abs(e.fov-ae)>.01||e.aspect!==f)&&(e.fov=ae,e.aspect=f,e.updateProjectionMatrix()),e.updateMatrixWorld(!0)}},J={distancePerMeter:1,speedBonusMax:500,speedBonusFloor:6,speedBonusCeil:14,carve:100,cutback:250,snap:400,floater:300,barrelPerSecond:500,barrelShallow:.4,barrelDeep:2,barrelExit:500,barrelExitPerSecond:300,barrelLoss:.6,air:800,airPer180:500,airFlip:900,airGrab:300,cleanLip:2,cleanExit:500,lateDrop:300,lateDropMax:1e3,dropIn:100,closeCall:400,comboStep:.4,comboRepeat:.1,comboWindow:3,comboMax:4,barrelMultiplier:3,flowPerManeuver:6,flowPerPump:1,flowPerRisk:14,flowStallDrain:15,flowMax:100,pocketMultiplier:2,pocketDuration:8,bestWaves:3},C2=[[`S`,145e3],[`A`,66e3],[`B`,18e3],[`C`,0]],w2=[[`S`,12e4],[`A`,55e3],[`B`,8e3],[`C`,0]],T2=e=>Math.round(J.speedBonusMax*o((e-J.speedBonusFloor)/(J.speedBonusCeil-J.speedBonusFloor),0,1)),E2=e=>Math.floor((Math.abs(e)+30)/180),e4=e=>Math.floor((Math.abs(e)+40)/360),t4=(e,t,n=0,r=!1)=>Math.round((J.air+J.airPer180*E2(e)+J.airFlip*e4(n)+(t?J.airGrab:0))*(r?J.cleanLip:1)),n4=e=>Math.round((J.lateDrop+(J.lateDropMax-J.lateDrop)*o((.36-e)/.4,0,1))/50)*50;function r4(e,t,n){let r=e+t*600+(n?1500:0);return r>=42e3?`S`:r>=18e3?`A`:r>=5e3?`B`:`C`}function i4(e,t){let n=t,r=0,i=0;for(let t=0;t<e.length;t++){let a=e[t].score;a>n?(i=r,r=n,n=a):a>r?(i=r,r=a):a>i&&(i=a)}return n+r+i}function a4(e,t=`full`){for(let[n,r]of t===`class`?w2:C2)if(e>=r)return n;return`C`}function o4(e,t=`full`){let n=t===`class`?w2:C2;for(let t=n.length-2;t>=0;t--){let[r,i]=n[t],a=n[t+1][1];if(e<i)return{grade:r,missing:Math.ceil(i-e),progress:o((e-a)/(i-a),0,1)}}return null}var s4=class{constructor(){n(this,`score`,0),n(this,`combo`,1),n(this,`comboTimer`,0),n(this,`flow`,0),n(this,`pocketTimer`,0),n(this,`filled`,!1),n(this,`distance`,0),n(this,`topSpeed`,0),n(this,`barrelTime`,0),n(this,`longestBarrel`,0),n(this,`airTime`,0),n(this,`cleanExit`,!1),n(this,`inBarrel`,0),n(this,`kinds`,new Set),n(this,`lastKind`,null)}resetSession(){this.flow=0,this.filled=!1,this.pocketTimer=0,this.longestBarrel=0,this.resetWave()}resetWave(){this.score=0,this.combo=1,this.comboTimer=0,this.distance=0,this.topSpeed=0,this.barrelTime=0,this.airTime=0,this.cleanExit=!1,this.kinds.clear(),this.lastKind=null,this.inBarrel=0}get multiplier(){return this.combo*(this.pocketTimer>0?J.pocketMultiplier:1)}get variety(){return this.kinds.size}maneuver(e,t){let n=e===this.lastKind?J.comboRepeat:J.comboStep;this.combo=this.comboTimer>0?Math.min(J.comboMax,Math.round((this.combo+n)*100)/100):1,this.lastKind=e,this.comboTimer=J.comboWindow;let r=Math.round(t*this.multiplier);return this.score+=r,this.kinds.add(e),this.addFlow(J.flowPerManeuver+(e===`lateDrop`||e===`barrelExit`||e===`closeCall`?J.flowPerRisk:0)),r}bonus(e){let t=Math.round(e*this.multiplier);return this.score+=t,t}addFlow(e){this.pocketTimer>0||(this.flow=o(this.flow+e,0,J.flowMax),this.flow>=J.flowMax&&(this.pocketTimer=J.pocketDuration,this.flow=0,this.filled=!0))}ride(e,t){let n=Math.max(0,e);this.distance+=n,this.score+=n*J.distancePerMeter,t>this.topSpeed&&(this.topSpeed=t)}barrel(e,t){this.barrelTime+=e,this.barrelTime>this.longestBarrel&&(this.longestBarrel=this.barrelTime);let n=J.barrelPerSecond*J.barrelMultiplier*(J.barrelShallow+(J.barrelDeep-J.barrelShallow)*t)*this.combo*e;this.score+=n,this.inBarrel+=n,this.comboTimer=J.comboWindow,this.kinds.add(`barrel`)}get barrelPoints(){return this.inBarrel}keepBarrel(){this.inBarrel=0}loseBarrel(){let e=Math.round(this.inBarrel*J.barrelLoss);return this.score-=e,this.inBarrel=0,e}tick(e,t){this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.comboTimer=0,this.combo=1)),this.pocketTimer>0&&(this.pocketTimer=Math.max(0,this.pocketTimer-e)),t&&(this.flow=Math.max(0,this.flow-J.flowStallDrain*e))}wipeout(){this.combo=1,this.comboTimer=0,this.pocketTimer=0,this.flow=0}finish(){this.score+=T2(this.topSpeed);let e=Math.round(this.score);return{score:e,distance:Math.round(this.distance),topSpeed:this.topSpeed,barrelTime:this.barrelTime,airTime:this.airTime,cleanExit:this.cleanExit,variety:this.variety,grade:r4(e,this.variety,this.cleanExit)}}},c4=()=>({left:!1,right:!1,pump:!1,stall:!1,jump:!1,tuck:!1,spinLeft:!1,spinRight:!1,reset:!1}),l4=()=>({x:0,y:0,z:-2.4,speed:0,heading:0,rail:0,crouch:0,airYaw:0,airRoll:0,vx:0,vy:0,vz:0,face:1,r:9,pumpFx:0,poseTime:0,grab:!1});function u4(e,t){t.x=e.x,t.y=e.y,t.z=e.z,t.speed=e.speed,t.heading=e.heading,t.rail=e.rail,t.crouch=e.crouch,t.airYaw=e.airYaw,t.airRoll=e.airRoll,t.vx=e.vx,t.vy=e.vy,t.vz=e.vz,t.face=e.face,t.r=e.r,t.pumpFx=e.pumpFx,t.poseTime=e.poseTime,t.grab=e.grab}var d4=1/60,f4=4.2,p4={index:0,height:2.7,peel:7,duration:18,barrel:1,open:.3,last:!1},m4=-2.6,h4=-1.7,g4=.7,_4=.7,v4=19,y4=1.2,b4=2.4,x4=.12,S4=2.2,C4=20,w4=1.08,T4=1.8,E4=.9,e3=.6,t3=.85,n3=4,r3=1.6,i3=1.4,a3=.75,o3=class{constructor(){n(this,`state`,`TITLE`),n(this,`seed`,1),n(this,`mode`,`full`),n(this,`waves`,bv(1)),n(this,`waveSet`,2),n(this,`waveIndex`,0),n(this,`wave`,Sv()),n(this,`surfer`,l4()),n(this,`prev`,l4()),n(this,`score`,new s4),n(this,`input`,c4()),n(this,`results`,[]),n(this,`events`,[]),n(this,`time`,0),n(this,`clock`,0),n(this,`stateTime`,0),n(this,`timeScale`,1),n(this,`slowmo`,0),n(this,`reducedMotion`,!1),n(this,`ending`,-1),n(this,`cuts`,0),n(this,`biggestAir`,0),n(this,`longestBarrel`,0),n(this,`topSpeed`,0),n(this,`falls`,0),n(this,`firstAir`,-1),n(this,`firstBarrel`,-1),n(this,`causes`,{}),n(this,`missed`,0),n(this,`deepest`,0),n(this,`takeoffOpen`,!1),n(this,`resetHold`,0),n(this,`pumps`,0),n(this,`climbs`,0),n(this,`escapes`,0),n(this,`deepRuns`,0),n(this,`runDepth`,0),n(this,`low`,!1),n(this,`chased`,!1),n(this,`trying`,!1),n(this,`triedLip`,!1),n(this,`launching`,!1),n(this,`flown`,!1),n(this,`idleTime`,0),n(this,`ride`,c2()),n(this,`air`,v2()),n(this,`lipTimer`,0),n(this,`caughtTimer`,0),n(this,`slowTimer`,0),n(this,`wallTimer`,0),n(this,`tuckLost`,0),n(this,`paddle`,0),n(this,`turnAcc`,0),n(this,`maxHeading`,0),n(this,`upTime`,9),n(this,`snapCool`,0),n(this,`floatAcc`,0),n(this,`barrelRun`,0),n(this,`closeoutCalled`,!1),n(this,`jumpHeld`,!1),n(this,`resumeState`,`RIDE`),n(this,`lesson`,null)}start(e,t=`full`,n=2){this.waveSet=n,this.open(e,t,bv(e,t,n),null)}startLesson(e,t=1){let n=new t2(e,t);this.open(t,`class`,[n.spec],n)}open(e,t,n,r){this.seed=e,this.mode=t,this.waves=n,this.lesson=r,this.waveIndex=0,this.results.length=0,this.time=this.clock=this.wave.flow=0,this.biggestAir=0,this.longestBarrel=0,this.topSpeed=0,this.falls=this.missed=this.deepest=0,this.firstAir=this.firstBarrel=-1;for(let e of Object.keys(this.causes))delete this.causes[e];this.escapes=this.deepRuns=this.runDepth=0,this.pumps=this.climbs=0,this.low=!1,this.wave.x0=0,this.surfer.x=0,this.score.resetSession(),this.beginWave()}get spec(){return this.waves[this.waveIndex]}get section(){return _v(this.wave.p)}get zone(){return _y(this.surfer.r,this.wave)}get timeLeft(){return Math.max(0,180-this.time)}get timeUp(){return this.mode===`full`&&this.time>=180}get pumpReady(){return this.state===`RIDE`&&u2(this.surfer.face)}get pumpCooled(){return this.ride.pumpCool<=0}get playing(){return this.state!==`TITLE`&&this.state!==`LOADING`&&this.state!==`RESULTS`&&this.state!==`PAUSED`}get threat(){if(this.state!==`RIDE`)return 0;let e=this.wave,t=s(-3.5,-8,e.hollow)+e.lead*.5;return 1-o((this.surfer.r-t)/5,0,1)}get cue(){return this.lesson?this.lesson.cue(this,this.coach):this.coach}get coach(){let e=this.surfer,t=this.wave,n=this.input;if(this.state===`PADDLE`)return this.takeoffOpen?`takeoff`:`paddle`;if(this.state===`BARREL`)return n.tuck?this.closing&&n.stall?`ease`:e.face>1?`barrelUp`:e.face<.4?`barrelDown`:this.canGoDeeper?`deeper`:`tuck`:`tuck`;if(this.state!==`RIDE`||this.ending>=0)return null;if(t.p>q.exitFrom)return`exit`;if(t.calling&&this.threat<.45){if(e.r>v4&&e.r<30)return`slow`;if(e.r<30)return`tuck`}if(this.launching&&(gv.shoulder-t.p)*this.spec.duration>S4)return`launch`;if(this.threat>.45)return`run`;if(this.pumps>=4&&this.climbs>=3&&this.idleTime<3&&(this.flown||t.p>.7))return null;if(this.ride.pumpCool<=0&&u2(e.face-e.vz*.2/dy(e.r,t))&&e.face<1.12)return`pump`;let r=e.heading>-.3&&e.face>.3&&m2(e)>q.airMinSpeed+.2;return e.face>.6||e.heading>.2&&e.face>.3||r?`climb`:`drop`}get closing(){return this.state===`BARREL`&&this.wave.p>pv(this.spec,this.wave.p)-x4}get canGoDeeper(){return this.escapes>0&&this.deepRuns<2&&!this.closing&&this.depth<.35}get total(){return i4(this.results,this.playing||this.state===`PAUSED`?Math.round(this.score.score):0)}pause(){this.playing&&(this.resumeState=this.state,this.state=`PAUSED`)}resume(){this.state===`PAUSED`&&(this.state=this.resumeState)}toTitle(){this.set(`TITLE`),this.cuts++}set(e){this.state=e,this.stateTime=0,this.surfer.poseTime=0}emit(e,t=0,n){e===`AIR`&&this.firstAir<0&&(this.firstAir=this.time),e===`BARREL`&&this.firstBarrel<0&&(this.firstBarrel=this.time),this.events.push(n?{type:e,points:t,note:n}:{type:e,points:t})}get depth(){return o((this.wave.lead-1-this.surfer.r)/11,0,1)}get inside(){return this.state===`BARREL`?this.barrelRun:0}skipWave(){this.playing&&this.finishWave()}beginWave(){let e=this.surfer,t=e.x;Object.assign(e,l4()),e.x=t,e.z=m4,this.wave.x0=t+9-(this.lesson?.lesson.start??9),this.score.resetWave(),this.ride=c2(),this.air=v2(),this.lipTimer=this.caughtTimer=this.slowTimer=this.wallTimer=this.tuckLost=0,this.turnAcc=this.maxHeading=this.floatAcc=this.barrelRun=this.paddle=0,this.upTime=9,this.snapCool=0,this.closeoutCalled=this.chased=this.trying=this.flown=this.launching=!1,this.takeoffOpen=!1,this.ending=-1,this.timeScale=1,this.slowmo=0,this.jumpHeld=this.input.jump;let n=this.waveIndex===0;Cv(this.spec,n?0:h4,f4,this.wave),l2(e,this.wave),n&&(e.z=oy(e.r,this.wave)-dy(e.r,this.wave)*.3,l2(e,this.wave)),e.y=my(e.x,e.z,this.clock,this.wave),u4(e,this.prev),this.cuts++,n?this.dropIn():this.set(`PADDLE`)}dropIn(){let e=this.surfer;e.speed=this.spec.peel*s(.95,1.2,o((.95-e.face)/.7,0,1))+this.paddle*.6+(this.waveIndex===0?y4:0),e.heading=-.75,this.takeoffOpen=!1,this.emit(`DROP IN`,this.score.bonus(J.dropIn)),this.set(`TAKEOFF`)}finishWave(){if(this.lesson){this.timeScale=1,this.lesson.passed?this.set(`RESULTS`):this.beginWave();return}let e=this.score.finish();this.results.push(e),this.biggestAir=Math.max(this.biggestAir,e.airTime),this.longestBarrel=Math.max(this.longestBarrel,this.score.longestBarrel),this.topSpeed=Math.max(this.topSpeed,e.topSpeed),this.waveIndex++,this.timeScale=1,this.waveIndex>=this.waves.length||this.timeUp?(this.waveIndex=Math.min(this.waveIndex,this.waves.length-1),this.set(`RESULTS`)):this.beginWave()}wipeout(e){this.falls++,this.causes[e]=(this.causes[e]??0)+1;let t=this.score.flow>=C4||this.score.pocketTimer>0;this.score.wipeout();let n=this.state===`BARREL`?this.score.loseBarrel():0;this.events.push({type:`WIPEOUT`,points:0,cause:e,...n>0?{lost:n}:{},...t?{flowLost:t}:{}});let r=this.surfer;r.vx=r.speed*.6,r.vy=Math.max(r.vy,2.6),r.vz=-1.5,this.set(`WIPEOUT`),this.timeScale=this.reducedMotion?1:a3}exitClean(e){this.ending>=0||(e&&(this.score.cleanExit=!0,this.emit(`CLEAN EXIT`,this.score.maneuver(`cleanExit`,J.cleanExit))),this.ending=g4)}step(){let e=d4;if(this.state===`PAUSED`||this.state===`LOADING`)return;this.clock+=e,this.stateTime+=e,this.surfer.poseTime+=e;let t=this.wave,n=this.events.length;if(u4(this.surfer,this.prev),this.state===`TITLE`||this.state===`RESULTS`){this.idle(e);return}this.time+=e;let r=s(1.4,7,c(-.4,.9,t.t));if(t.flow+=r*e,Cv(this.spec,t.t+e,f4,t),this.slowmo>0&&(this.slowmo-=e,this.timeScale=this.slowmo>0?.5:1),this.resetHold=this.input.reset?this.resetHold+e:0,this.resetHold>=1)this.resetHold=-99,this.finishWave();else{switch(this.state){case`PADDLE`:this.stepPaddle(e);break;case`TAKEOFF`:this.stepTakeoff(e);break;case`RIDE`:case`BARREL`:this.stepRiding(e);break;case`AIR`:this.stepAirborne(e);break;case`WIPEOUT`:this.stepWipeout(e)}if(this.playing){this.score.filled&&(this.score.filled=!1,this.emit(`FLOW FULL`));let t=this.state===`RIDE`||this.state===`BARREL`||this.state===`AIR`;this.score.tick(e,t&&this.surfer.speed<3.5),this.lesson?.watch(this,e,n)&&(this.timeScale=1,this.set(`RESULTS`))}}}idle(e){let t=this.wave;t.flow+=7*e,Cv(p4,7.2+Math.sin(this.clock*.12)*.5,f4,t);let n=this.surfer;n.r=20.5+Math.sin(this.clock*.5)*1.2,n.x=t.sb+n.r,n.z=oy(n.r,t)-dy(n.r,t)*(.55+.2*Math.sin(this.clock*.7)),n.heading=Math.cos(this.clock*.7)*-.3,n.rail=Math.sin(this.clock*.7)*.4,n.speed=7.5,n.crouch=.35,n.airYaw=n.airRoll=0,n.grab=!1,n.y=my(n.x,n.z,this.clock,t),l2(n,t)}stepPaddle(e){let t=this.surfer,n=this.wave,r=this.input;if(this.timeUp){this.finishWave();return}this.paddle=l(this.paddle,+!!r.pump,3,e),t.speed=.6+this.paddle*1.6,n.t>0&&(t.z+=(2.3-this.paddle*.9)*e),t.x+=this.paddle*.5*e,l2(t,n),t.y=my(t.x,t.z,this.clock,n),t.heading=-.5;let i=t.face<.98&&t.face>-.02&&n.t>-1.2;i&&!this.takeoffOpen&&this.emit(`TAKE OFF`),this.takeoffOpen=i;let a=r.jump&&(!this.jumpHeld||this.stateTime>.5);r.jump||(this.jumpHeld=!1),i&&a?(t.face<.36&&this.emit(`LATE DROP`,this.score.maneuver(`lateDrop`,n4(t.face))),n.t<0&&(n.t=Math.min(0,n.t+.3)),this.dropIn()):t.face<-.35&&(this.missed++,this.emit(`MISSED IT`),this.finishWave())}stepTakeoff(e){let t=this.surfer,n=this.wave,r=o(this.stateTime/_4,0,1);t.x+=t.speed*e,t.r=t.x-n.sb;let i=oy(t.r,n)-dy(t.r,n)*.74;t.z=l(t.z,i,3.2,e),t.heading=s(-.75,-.1,c(.3,1,r)),t.crouch=s(1,.45,r),l2(t,n),t.y=my(t.x,t.z,this.clock,n),this.score.ride(t.speed*e,t.speed),r>=1&&(this.ride.pumpHeld=this.input.pump,this.ride.jumpHeld=this.input.jump,this.set(`RIDE`))}stepRiding(e){let t=this.surfer,n=this.wave,r=this.input,i=this.ride,a=this.state===`BARREL`,o=t.heading;if(f2(t,i,r,n,this.spec.peel*(this.score.pocketTimer>0?w4:1),a,this.clock,e),i.pumpResult>0?(this.emit(`PUMP`),this.score.addFlow(J.flowPerPump)):i.pumpResult<0&&this.emit(i.pumpResult===-1?`TOO HIGH`:i.pumpResult===-2?`EARLY`:`LATE`),i.pumpResult>0&&this.pumps++,this.idleTime=i.pumpResult>0||this.events.some(e=>e.points>0)?0:this.idleTime+e,this.ending<0&&this.score.ride(t.vx*e,t.speed),this.ending>=0){this.ending-=e,this.ending<0&&this.finishWave();return}if(a||this.detectManeuvers(o,e),this.threat>.7?this.chased=!0:this.chased&&this.threat<.2&&(this.chased=!1,this.emit(`CLOSE CALL`,this.score.maneuver(`closeCall`,J.closeCall))),t.face>.75?this.low=!0:this.low&&t.face<.3&&(this.low=!1,this.climbs++),!this.closeoutCalled&&this.section===`Closeout`&&(this.closeoutCalled=!0,this.emit(`CLOSEOUT`)),!a&&h2(t,i,n)){this.trying=this.launching=!1,this.flown=!0,this.air=v2(),this.air.clean=g2(i),_2(t,this.air.clean),i.jumpBuffer=9,this.air.clean&&(this.score.addFlow(J.flowPerRisk),this.emit(`CLEAN LIP`)),this.turnAcc=this.maxHeading=this.floatAcc=0;let e=t.vy*2/8.2;e>.5&&!this.reducedMotion&&(this.slowmo=e>1.1?.4:.3),this.set(`AIR`);return}this.watchLip(),a||this.explainLaunch();let s=sy(t.r,n),c=cy(t.r,n),l=n.hollow>.6&&s>.72;if(a)this.stepBarrel(l,s,c,e);else{if(l&&r.tuck&&t.face>.2&&t.face<1.2){this.barrelRun=this.runDepth=0,this.wallTimer=0,this.tuckLost=0,this.lipTimer=0,this.emit(`BARREL`),this.reducedMotion||(this.slowmo=.45),this.set(`BARREL`);return}this.lipTimer=l&&t.face>.12?this.lipTimer+e:0,this.caughtTimer=c>.35?this.caughtTimer+e:Math.max(0,this.caughtTimer-e);let n=this.waveIndex===0,i=n?n3:T4;if(this.lipTimer>i||this.caughtTimer>(n?i3:t3)){this.wipeout(this.lipTimer>i?`lip`:this.section===`Closeout`?`closeout`:`caught`);return}}this.state!==`WIPEOUT`&&(this.slowTimer=t.speed<2?this.slowTimer+e:0,this.slowTimer>1.5?this.wipeout(`slow`):oy(t.r,n)-t.z<-1.1?this.exitClean(t.speed>1.5&&this.stateTime+this.score.distance>8):t.r>62?this.exitClean(!1):n.t>this.spec.duration+2.5&&this.exitClean(!0))}stepBarrel(e,t,n,r){let i=this.surfer;this.score.barrel(r,this.depth),this.barrelRun+=r,this.runDepth=Math.max(this.runDepth,this.depth),this.deepest=Math.max(this.deepest,this.runDepth),this.wallTimer=i.face<.2||i.face>1.28?this.wallTimer+r:0,this.caughtTimer=n>.45?this.caughtTimer+r:0,this.tuckLost=this.input.tuck?0:this.tuckLost+r;let a=this.wallTimer>(this.waveIndex===0?r3:E4)?`wall`:this.caughtTimer>.35?`shut`:this.tuckLost>e3&&e?`stoodUp`:null;a?this.wipeout(a):!e&&t<.62&&(this.score.keepBarrel(),this.barrelRun>.5&&(this.escapes++,this.runDepth>=.5&&this.deepRuns++,this.score.cleanExit=!0,i.speed=Math.min(q.maxSpeed,i.speed+b4),this.emit(`BARREL EXIT`,this.score.maneuver(`barrelExit`,Math.round(J.barrelExit+J.barrelExitPerSecond*this.barrelRun)),`${this.barrelRun.toFixed(1)} s inside`)),this.ride.pumpHeld=this.input.pump,this.set(`RIDE`))}detectManeuvers(e,t){let n=this.surfer,r=u(n.heading-e),i=n.heading/d;this.snapCool-=t,n.speed<4?this.turnAcc=0:(this.ride.overLip?this.floatAcc+=t:this.floatAcc>0&&n.face>.2&&(this.floatAcc>.45&&this.emit(`FLOATER`,this.score.maneuver(`floater`,J.floater)),this.floatAcc=0),Math.abs(i)>Math.abs(this.maxHeading)&&(this.maxHeading=i),i>30?this.upTime=0:this.upTime+=t,i<-8&&this.upTime<.55&&n.face<.5&&this.input.left&&this.snapCool<=0&&(this.emit(`SNAP`,this.score.maneuver(`snap`,J.snap)),this.snapCool=1.4,this.upTime=9,this.turnAcc=0),Math.abs(this.maxHeading)>100&&Math.abs(i)<45?(this.emit(`CUTBACK`,this.score.maneuver(`cutback`,J.cutback)),this.maxHeading=i,this.turnAcc=0,this.snapCool=1):Math.abs(i)<12&&(this.maxHeading=i),(Math.abs(n.rail)<.25||Math.sign(r)!==Math.sign(this.turnAcc))&&(this.turnAcc=0),Math.abs(n.rail)>.25&&(this.turnAcc+=r/d,Math.abs(this.turnAcc)>62&&(this.emit(`CARVE`,this.score.maneuver(`carve`,J.carve)),this.turnAcc=-Math.sign(this.turnAcc)*40)))}watchLip(){let e=this.surfer,t=e.face<.7&&cy(e.r,this.wave)<.2&&(this.launching?e.speed:m2(e)-.4)>q.airMinSpeed,n=this.launching?e.heading>.05||e.face<.24:e.heading>.35;this.launching=t&&n&&this.ride.floatTime<.5}explainLaunch(){let e=this.surfer,t=this.ride;t.jumpBuffer===0&&(this.trying=!0,this.triedLip=!1),this.trying&&(this.triedLip||=e.face<.24,p2(t)||(this.trying=!1,this.emit(this.triedLip?e.speed<=q.airMinSpeed?`TOO SLOW`:`WRONG ANGLE`:`NOT AT THE LIP`)))}stepAirborne(e){let t=this.surfer,n=this.air,r=b2(t,n,this.input,this.wave,this.clock,e);if(this.score.ride(t.vx*e,t.speed),r===`none`)return;if(this.score.airTime=Math.max(this.score.airTime,n.time),this.ride.jumpHeld=this.input.jump,this.ride.jumpBuffer=9,this.ride.pumpHeld=this.input.pump,this.ride.floatTime=0,r===`bad`){this.wipeout(`landing`);return}let i=n.yawInput/d,a=n.rollInput/d,o=n.grabTime>.2,s=[`${n.apex.toFixed(1)} m up`];n.clean&&s.push(`Clean lip`),E2(i)>0&&s.push(String(E2(i)*180)),e4(a)>0&&s.push(`Flip`),o&&s.push(`Grab`),this.emit(`AIR`,this.score.maneuver(`air`,t4(i,o,a,n.clean)),s.join(` + `)),this.upTime=9,this.set(`RIDE`)}stepWipeout(e){let t=this.surfer,n=this.wave;t.vx=l(t.vx,this.spec.peel*.35,1.2,e),t.vy-=9.81*e,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=t.vy*e,t.airRoll+=6*e*Math.max(0,1-this.stateTime*.6),t.airYaw+=3.5*e*Math.max(0,1-this.stateTime*.6),l2(t,n);let r=my(t.x,t.z,this.clock,n)-.25-.45*c(.7,1.7,this.stateTime);t.y<r&&(t.y=r,t.vy=0,t.vz*=.9),this.stateTime>=1&&this.finishWave()}},s3=`// The hero wave: one swept sheet running from the back of the swell, over the crest, out along the thrown lip,
// back under it, down the face and across the trough. As curl goes 0 -> 1 the lip unfolds from the face.
attribute vec2 aGrid; // r-parameter 0..1, profile parameter 0..1
varying vec3 vWorld;
varying vec2 vRest;
varying vec2 vFlowUv;
varying vec3 vN;
varying vec4 vWave; // foam, height 0..1, tube, streaks

vec3 lump(vec3 p, float k) {
  if (k <= 0.001) return p;
  vec2 w = vec2(p.x * 0.9, (p.z - uWave2.y * 0.45) * 0.9);
  float t = uWave2.z;
  float n = vnoise(w + vec2(0.0, t * 1.4)) * 0.6 + vnoise(w * 2.3 - vec2(t * 1.9, 0.0)) * 0.4;
  p.y += k * (n - 0.35) * smoothstep(0.0, 0.5, p.y) * (0.35 + 0.25 * uWave.x);
  return p;
}

void main() {
  float r = rOf(aGrid.x), v = aGrid.y;
  float k = collapseAt(r), c = curlAt(r);
  vec3 p, px, pv; float a, q, a2, q2;
  profile(r, v, p, a, q);
  float ev = v > 0.99 ? -0.006 : 0.006;
  float er = 0.12;
  profile(r + er, v, px, a2, q2);
  profile(r, v + ev, pv, a2, q2);
  float y0 = p.y, wf = faceWidth(r), root = max(swellHeight(r, a * wf), 0.0);
  p = lump(p, k); px = lump(px, k); pv = lump(pv, k);
  vec3 n = cross(px - p, (pv - p) * sign(ev));
  vN = normalize(n + vec3(0.0, 1e-5, 0.0));

  vec2 rest = p.xz;
  vec3 o = chopDisp(rest);
  p += o * mix(1.0, 0.25, q * c);

  float H = uWave.x * envelopeAt(r) + 0.001;
  float d = crestZ(r) - rest.y;
  bool inner = v > mix(V_BACK, V_LIP, 0.5);
  // Texture coordinate follows arc length on the face, so detail does not smear down the steep part.
  // Heights come from the undisplaced surface (y0), and lip vertices start from their height on the face.
  float onFace = max(y0, 0.0) * 0.75 * (1.0 - smoothstep(1.0, 1.6, a));
  float arc = v < V_BACK ? max(y0, 0.0) * 0.75 : onFace;
  if (v >= V_BACK && v < V_LIP) arc = root * 0.75 + (inner ? 1.0 : -1.0) * q * c * wf * 0.9;
  vFlowUv = vec2(rest.x, crestZ(r) - max(a * wf, -30.0) - uWave2.y + arc);

  // Foam budget, thresholded against the foam texture per pixel.
  float tip = smoothstep(0.62, 1.0, q) * smoothstep(0.10, 0.45, c) * (1.0 - k);
  float crest = (1.0 - smoothstep(0.0, 0.10, abs(a))) * smoothstep(0.02, 0.35, c) * 0.55;
  float white = k * (1.0 - smoothstep(1.7, 3.1, a)) * smoothstep(-5.5, -0.2, -abs(min(d, 0.0)));
  float impact = smoothstep(0.78, 1.0, c) * (1.0 - smoothstep(0.35, 1.0, abs(a - mix(0.75, 1.55, uWave.w)))) * 0.95;
  float residue = (1.0 - smoothstep(-9.0, 1.0, r)) * step(d, 0.0) * 0.46;
  float wake = k * smoothstep(1.4, 2.4, a) * (1.0 - smoothstep(3.0, 5.0, a)) * 0.5;
  float foam = max(max(max(tip * 0.95, crest), max(white * 1.15, impact)), max(residue, wake));
  float streaks = step(0.0, d) * (1.0 - smoothstep(0.9, 1.4, a)) * mix(0.10, 0.34, c) * (1.0 - smoothstep(10.0, 55.0, r));
  float tube = c * (1.0 - k) * (inner ? 1.0 : 0.0) * (1.0 - smoothstep(0.75, 1.15, a)) * smoothstep(0.55, 0.9, uWave.w + c * 0.25);
  vWave = vec4(foam, clamp(p.y / H, 0.0, 1.0) * smoothstep(0.25, 0.9, H), tube, streaks);

  // Tuck the outer rim just under the ocean grid.
  float rim = max(smoothstep(0.985, 1.0, v), 1.0 - smoothstep(0.0, 0.015, v));
  rim = max(rim, max(1.0 - smoothstep(0.0, 0.01, aGrid.x), smoothstep(0.99, 1.0, aGrid.x)));
  p.y -= rim * 0.25;
  vWorld = p;
  vRest = rest;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,c3=`uniform sampler2D uNoise; // rg slope, b soft noise, a foam lace
uniform vec4 uSurfer;     // xyz, shadow strength
uniform float uTubeCam;   // 1 while the camera is inside the barrel
#ifdef ENV_CUBE
  uniform samplerCube uEnv;
#endif
varying vec3 vWorld;
varying vec2 vRest;
varying vec2 vFlowUv;
varying vec3 vN;
varying vec4 vWave;

// Where the water is deep, on the face, with the sun behind it, and over the sand. Never black.
uniform vec3 uWater[4];
#define DEEP uWater[0]
#define TEAL uWater[1]
#define GLASS uWater[2]

void main() {
  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  float time = uWave2.z;
  float near = 1.0 / (1.0 + dist * 0.030);
  float mid = 1.0 / (1.0 + dist * 0.006);

  // Surface slope: Gerstner sum plus scrolling detail that fades with distance.
  vec2 uv = vFlowUv;
  vec4 t1 = texture2D(uNoise, uv * 0.115 + vec2(time * 0.011, -time * 0.017));
  vec4 t2 = texture2D(uNoise, uv.yx * 0.031 + vec2(-time * 0.006, time * 0.008));
  vec2 slope = (t1.rg - 0.5) * 0.42 * near + (t2.rg - 0.5) * 0.46 * mid;
  #ifdef FINE_DETAIL
    vec4 t3 = texture2D(uNoise, uv * 0.43 + vec2(-time * 0.031, time * 0.022));
    slope += (t3.rg - 0.5) * 0.26 * near * near;
  #endif
  #ifdef PIXEL_CHOP
    slope += chopSlope(vRest) * (1.0 - smoothstep(150.0, 420.0, dist));
  #endif
  // The face is glassier than the open water.
  slope *= mix(1.0, 0.62, clamp(vWave.y * 1.5, 0.0, 1.0));
  vec3 T = vec3(1.0, 0.0, 0.0);
  vec3 N0 = normalize(vN);
  vec3 B = normalize(cross(T, N0));
  vec3 N = normalize(N0 - T * slope.x - B * slope.y);
  float nv = dot(N, V);
  // Toward the beach the sea gets shallow: paler, greener, and less of a mirror, so the sand does not run into the sky's reflection.
  float offshore = vWorld.z - uWave2.w;
  float shallow = 1.0 - smoothstep(5.0, 46.0, offshore);
  // Slopes facing away from the eye cannot be seen; bend them back so grazing water stays smooth.
  if (nv < 0.02) { N = normalize(N + V * (0.02 - nv)); nv = 0.02; }

  float fres = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  // Distant water is rougher than one normal can say, so it never reaches full mirror.
  fres *= mix(1.0, 0.52, 1.0 - mid);
  fres *= 1.0 - 0.62 * shallow;
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) * 0.98 + 0.02;
  #ifdef ENV_CUBE
    vec3 refl = textureCube(uEnv, R).rgb;
  #else
    vec3 refl = skyBase(R);
  #endif
  refl = min(refl, vec3(2.2));

  // Body colour: dark where deep, green where the sun shines through thin water near the crest.
  float h = vWave.y;
  float sunBack = pow(max(dot(-V, normalize(uSun + vec3(0.0, 0.10, 0.0))), 0.0), 3.0);
  float up = N0.y;
  vec3 body = mix(DEEP, TEAL, clamp(0.16 + h * 0.75 + (1.0 - up) * 0.28, 0.0, 1.0));
  body += GLASS * smoothstep(0.35, 1.0, h) * (0.09 + 0.85 * sunBack) * (0.75 + 0.5 * t2.b);
  body += TEAL * max(dot(N, uSun), 0.0) * 0.35;

  body = mix(body, uWater[3], shallow * 0.72);

  // Inside the tube: absorb, then let light in through the lip with slow caustic bands.
  float tube = vWave.z;
  if (tube > 0.01) {
    float bands = texture2D(uNoise, vec2(vRest.x * 0.05 - time * 0.12, vWorld.y * 0.10 + time * 0.05)).b;
    float caustic = smoothstep(0.42, 0.78, bands);
    vec3 inside = mix(DEEP + TEAL * 0.12, GLASS * 0.95, smoothstep(0.20, 1.05, h)) * (0.55 + 1.15 * caustic);
    // Daylight comes in from the open end, so the tube glows brighter the nearer the way out.
    float way = smoothstep(1.0, 15.0, vWorld.x - cameraPosition.x) * uTubeCam;
    inside += (GLASS * 0.75 + SUN_COLOR * 0.16) * way * (0.45 + 0.75 * caustic);
    body = mix(body, inside, tube * 0.85);
    refl *= mix(1.0, 0.32, tube);
  }

  vec3 col = mix(body, refl, fres);

  // Sun: a tight glitter lobe and a broad warm sheen.
  vec3 Hv = normalize(V + uSun);
  float nh = max(dot(N, Hv), 0.0);
  float spark = pow(nh, 520.0) * 9.0 * (0.45 + 1.3 * t1.b);
  float sheen = pow(nh, 48.0) * mix(0.34, 0.75, 1.0 - near);
  float lit = 1.0 - tube * 0.85;
  col += SUN_COLOR * (spark + sheen) * lit;

  // Contact shadow under the board.
  vec3 ds = vWorld - uSurfer.xyz;
  col *= 1.0 - uSurfer.w * exp(-dot(ds, ds) * 1.9);

  // Foam: a budget from the vertex shader against a lace texture. Low budgets give threads, high ones solid white.
  vec2 fuv = vec2(uv.x * 0.21, uv.y * 0.17);
  float lace = texture2D(uNoise, fuv).a * 0.62 + texture2D(uNoise, fuv * 2.7 + 0.37).a * 0.38;
  // Two broken lines of small surf in front of the sand.
  float gap = texture2D(uNoise, vec2(vWorld.x * 0.006, 0.3 + time * 0.002)).b - 0.5, line = offshore + gap * 16.0 + sin(time * 0.35) * 2.0;
  float surf = (1.0 - smoothstep(1.0, 3.4, abs(line - 12.0))) * step(-0.02, gap) + (1.0 - smoothstep(0.8, 3.0, abs(line - 27.0))) * step(gap, 0.03);
  float amount = vWave.x + 0.85 * surf * (1.0 - tube) + (t2.b - 0.5) * 0.35 * step(0.02, vWave.x);
  // Streaks drawn up the face by the flow.
  float st = texture2D(uNoise, vec2(uv.x * 0.15, uv.y * 0.035)).a;
  float foam = smoothstep(1.0 - amount, 1.32 - amount, lace) * step(0.015, vWave.x + surf);
  foam = max(foam, smoothstep(0.50, 1.0, st * (0.55 + 0.8 * t2.b)) * vWave.w * 0.8);
  // Open-ocean flecks, only near the camera.
  foam = max(foam, smoothstep(0.80, 0.98, lace * (0.62 + 0.5 * t2.b)) * 0.35 * near);
  if (foam > 0.003) {
    float shade = 0.50 + 0.50 * smoothstep(0.1, 0.8, lace);
    vec3 fn = normalize(N0 + vec3(slope.x, 0.0, slope.y) * -1.6);
    float wrap = clamp(dot(fn, uSun) * 0.62 + 0.38, 0.0, 1.0);
    vec3 foamCol = (uAmbient + SUN_COLOR * wrap * 0.95) * shade;
    foamCol += SUN_COLOR * sunBack * 0.22;
    foamCol *= 1.0 - tube * 0.45;
    col = mix(col, foamCol, clamp(foam, 0.0, 1.0) * 0.94);
  }

  col = applyFog(col, -V, dist);
  gl_FragColor = vec4(col, 1.0);
OUTPUT
}
`,l3=`// The torn edge of the lip: a narrow curtain that starts on top of the lip, wraps its edge and falls off it.
attribute vec2 aGrid; // the wave's own r-parameter, 0..1 from the lip to the loose end of the curtain
varying vec3 vWorld;
varying vec2 vUvw;   // metres along the wave, metres down the curtain
varying vec2 vEdge;  // across 0..1, strength
varying float vLit;

const float WRAP = 0.42; // share of the curtain that lies on the lip

void main() {
  float r = rOf(aGrid.x), e = aGrid.y, k = collapseAt(r), c = curlAt(r);
  float tip = mix(V_BACK, V_LIP, 0.5), back = 0.055;
  vec3 p, p0; float a, q;
  profile(r, tip, p, a, q);
  profile(r, tip - back, p0, a, q);
  vec3 dir = p - p0; float len = max(length(dir), 1e-3); dir /= len;
  float H = uWave.x * envelopeAt(r);
  float hang = H * 0.20 * (0.55 + 0.9 * vnoise(vec2((r + uWave.y) * 0.9, uWave2.z * 1.1)));
  float down;
  if (e < WRAP) {
    float t = e / WRAP;
    profile(r, tip - back * (1.0 - t), p, a, q);
    down = -len * (1.0 - t);
    // Just clear of the sheet, on the side the sky sees.
    p.y += 0.035 * H * (1.0 - t * 0.5);
    p.z -= 0.012 * H;
  } else {
    // Keeps the way the lip was going, and gravity takes over.
    float t = (e - WRAP) / (1.0 - WRAP);
    p += dir * hang * t * 0.8;
    p.y -= hang * t * t * 1.1;
    down = hang * t * 1.4;
  }
  vec3 o = chopDisp(p.xz);
  p += o * mix(1.0, 0.25, c);
  vWorld = p;
  vUvw = vec2(p.x, down);
  vEdge = vec2(e, smoothstep(0.18, 0.55, c) * (1.0 - smoothstep(0.0, 0.7, k)));
  vLit = clamp(0.55 + 0.45 * dir.y, 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  if (vEdge.y < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,u3=`uniform sampler2D uNoise;
uniform float uTime;
varying vec3 vWorld;
varying vec2 vUvw;
varying vec2 vEdge;
varying float vLit;
void main() {
  float e = vEdge.x;
  // Threads run the way the water falls: tight along the wave, long down the curtain.
  float t1 = texture2D(uNoise, vec2(vUvw.x * 0.36, vUvw.y * 0.10 - uTime * 0.16)).a;
  float t2 = texture2D(uNoise, vec2(vUvw.x * 0.93 + 0.4, vUvw.y * 0.24 - uTime * 0.27)).a;
  float t3 = texture2D(uNoise, vec2(vUvw.x * 0.11, 0.3 - uTime * 0.05)).b;
  float n = t1 * 0.55 + t2 * 0.35 + t3 * 0.35;
  // Whole over the edge, more and more holes toward both ends.
  float body = smoothstep(0.0, 0.30, e) * (1.0 - smoothstep(0.42, 1.0, e));
  float a = smoothstep(0.62 - body * 0.62, 0.86 - body * 0.50, n) * vEdge.y;
  if (a < 0.01) discard;
  vec3 v = vWorld - cameraPosition; float dist = length(v); v /= dist;
  float back = pow(max(dot(v, uSun), 0.0), 3.0);
  float shade = 0.50 + 0.62 * smoothstep(0.18, 0.75, t2 * 0.6 + t1 * 0.5);
  vec3 c = (uAmbient * 1.06 + SUN_COLOR * (0.42 * vLit + 0.50 * back)) * shade;
  gl_FragColor = vec4(applyFog(c, v, dist), a);
OUTPUT
}
`,d3=`// GPU mirror of src/game/wave.ts. Change both together.
uniform vec4 uWave;   // face height, breaking point x, lip lead, hollowness
uniform vec4 uWave2;  // crest z, flow offset, time, shoreline z
uniform vec4 uChop[CHOP_N]; // dirX, dirZ, amplitude, wavenumber
uniform float uChopW[CHOP_N];

const float STEEP = 0.75;
const float HOLLOW_NORM = 1.14448;

float crestZ(float r) { float q = clamp(r, 0.0, 90.0); return uWave2.x + 0.0022 * q * q; }
float curlAt(float r) { return 1.0 - smoothstep(-2.5 + uWave.z, 5.0 + uWave.z, r); }
float collapseAt(float r) {
  return 1.0 - smoothstep(mix(-11.0, -17.0, uWave.w) + uWave.z * 0.5, mix(-3.5, -8.0, uWave.w) + uWave.z * 0.5, r);
}
float steepAt(float r) { return 1.0 - smoothstep(5.0, 46.0, r); }
float envelopeAt(float r) {
  return mix(1.0, 0.3, smoothstep(12.0, 95.0, r)) * (1.0 - smoothstep(110.0, 195.0, r)) * smoothstep(-74.0, -40.0, r);
}
float faceWidth(float r) { return uWave.x * mix(3.4, mix(1.95, 1.3, uWave.w), steepAt(r)); }

// Swell height at distance r ahead of the break and d in front of the crest.
float swellHeight(float r, float d) {
  float s = steepAt(r);
  float H = uWave.x * envelopeAt(r);
  float wf = faceWidth(r);
  float f;
  if (d >= 0.0) {
    float a = min(d / wf, 1.0);
    float c = cos(a * 1.5707963);
    float e = (1.0 - a) * 0.992;
    f = mix(c * c, (1.0 - sqrt(1.0 - e * e)) * HOLLOW_NORM, s * mix(0.62, 0.96, uWave.w));
  } else {
    float b = d / (uWave.x * 2.0);
    f = exp(-b * b);
  }
  float tr = (d - wf * 1.1) / (wf * 0.75);
  float y = H * f - 0.1 * H * s * exp(-tr * tr);
  float k = collapseAt(r);
  float m = (d - uWave.x * 0.55) / (uWave.x + 1.3);
  float mound = H * 0.5 * mix(1.0, 0.4, 1.0 - smoothstep(-60.0, -14.0, r)) * exp(-m * m);
  return mix(y, mound, k);
}

// Gerstner displacement at a rest position.
vec3 chopDisp(vec2 q) {
  vec3 o = vec3(0.0);
  float zw = q.y - uWave2.y;
  for (int i = 0; i < CHOP_N; i++) {
    vec4 c = uChop[i];
    float ph = c.w * (c.x * q.x + c.y * zw) - uChopW[i] * uWave2.z;
    float co = cos(ph);
    o += vec3(c.x * c.z * STEEP * co, c.z * sin(ph), c.y * c.z * STEEP * co);
  }
  return o;
}

// Analytic slope of the Gerstner sum, used per pixel on mid and high.
vec2 chopSlope(vec2 q) {
  vec2 g = vec2(0.0);
  float zw = q.y - uWave2.y;
  for (int i = 0; i < CHOP_N; i++) {
    vec4 c = uChop[i];
    float ph = c.w * (c.x * q.x + c.y * zw) - uChopW[i] * uWave2.z;
    g += c.xy * (c.w * c.z * cos(ph)) / (1.0 - STEEP * c.w * c.z * sin(ph));
  }
  return g;
}
`,f3=`// The cross-section of the hero wave. The sheet and the torn edge of its lip are both built from it, so they always meet.
const float V_BACK = 0.20;
const float V_LIP = 0.54;
const float V_FACE = 0.86;
const float A_JOIN = 0.045;
const float A_SMOOTH = 0.30;

float hash1(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y);
}

// Dense around the break, stretched toward the shoulder and the whitewater.
float rOf(float u) {
  float t = u - 0.36;
  float s = t * 44.0;
  return 2.0 + s + (t > 0.0 ? 640.0 * t * t * t : 1290.0 * t * t * t);
}

void profile(float r, float v, out vec3 p, out float a, out float q) {
  float c = curlAt(r), wf = faceWidth(r), d; q = 0.0;
  if (v < V_BACK) {
    float t = 1.0 - v / V_BACK;
    d = -27.0 * t * (0.25 + 0.75 * t);
  } else if (v < V_LIP) {
    float t = (v - V_BACK) / (V_LIP - V_BACK);
    q = t < 0.5 ? t * 2.0 : 2.0 - t * 2.0;
    d = wf * mix(t * A_SMOOTH, max(0.0, t * 2.0 - 1.0) * A_JOIN, c);
  } else if (v < V_FACE) {
    float t = (v - V_LIP) / (V_FACE - V_LIP);
    d = wf * mix(mix(A_SMOOTH, 1.0, t), mix(A_JOIN, 1.0, t * (0.55 + 0.45 * t)), c);
  } else {
    float t = (v - V_FACE) / (1.0 - V_FACE);
    d = mix(wf, 25.0, t * (0.4 + 0.6 * t));
  }
  a = d / wf;
  float k = collapseAt(r);
  float y = swellHeight(r, d);
  float H = uWave.x * envelopeAt(r);
  float qc = q * c;
  float keep = 1.0 - k;
  // Ballistic lip: thrown out and slightly up, then falling to the trough.
  float ragged = 1.0 + (vnoise(vec2((r + uWave.y) * 1.3, uWave2.z * 0.7)) - 0.5) * 0.16 * q;
  d += wf * mix(0.70, 1.55, uWave.w) * qc * ragged * keep;
  y += H * (mix(0.12, 0.34, uWave.w) * qc - mix(0.92, 1.36, uWave.w) * qc * qc) * keep;
  p = vec3(r + uWave.y, y, crestZ(r) - d);
}
`,p3=`uniform vec3 uSun;
// The palette of the place. See src/config/places.ts.
uniform vec3 uSunColor;
uniform vec3 uAmbient;
uniform vec3 uSky[5]; // horizon, horizon at the sun, middle, middle at the sun, zenith

#define SUN_COLOR uSunColor

// The dome, the reflections and the fog all use this, so they always agree.
vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  float s = max(dot(d, uSun), 0.0);
  float az = dot(normalize(d.xz + 1e-5), normalize(uSun.xz)) * 0.5 + 0.5;
  az *= az;
  vec3 c = mix(mix(uSky[0], uSky[1], az), mix(uSky[2], uSky[3], az), smoothstep(0.0, 0.15, h));
  c = mix(c, uSky[4], smoothstep(0.08, 0.60, h));
  float s2 = s * s, s8 = s2 * s2 * s2 * s2;
  c += SUN_COLOR * (0.14 * s8 + 0.42 * pow(s, 60.0) + 2.0 * pow(s, 700.0));
  return c;
}

// Aerial perspective: blend toward the horizon colour behind the surface.
vec3 applyFog(vec3 c, vec3 viewDir, float dist) {
  vec3 dir = normalize(vec3(viewDir.x, 0.012, viewDir.z));
  float f = 1.0 - exp(-dist * 0.00036);
  return mix(c, min(skyBase(dir), vec3(1.6)), f * f * 0.96);
}
`,m3=`  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,h3=Math.PI/180*24,g3=Math.PI/180*19,_3=new V(Math.cos(g3)*Math.cos(h3),Math.sin(g3),Math.cos(g3)*Math.sin(h3)).normalize();function v3(e,t){let n=wv.slice(0,e.chop);return{uWave:{value:new na},uWave2:{value:new na},uChop:{value:n.map(e=>new na(e[0],e[1],e[2],Math.PI*2/e[3]))},uChopW:{value:n.map(e=>Math.sqrt(9.81*Math.PI*2/e[3]))},uSun:{value:_3},uSunColor:{value:new V},uAmbient:{value:new V},uSky:{value:Array.from({length:5},()=>new V)},uCloud:{value:[new V,new V]},uWater:{value:Array.from({length:4},()=>new V)},uNight:{value:new B},uNoise:{value:t},uSurfer:{value:new na},uTubeCam:{value:0},uEnv:{value:null}}}function y3(e,t){let n=(e,t)=>{e.set(t[0],t[1],t[2])};n(e.uSunColor.value,t.sun),n(e.uAmbient.value,t.ambient),[t.horizon,t.horizonSun,t.middle,t.middleSun,t.zenith].forEach((t,r)=>n(e.uSky.value[r],t)),[t.cloudLit,t.cloudShade].forEach((t,r)=>n(e.uCloud.value[r],t)),[t.deep,t.teal,t.glass,t.shallow].forEach((t,r)=>n(e.uWater.value[r],t)),e.uNight.value.set(t.night,t.aurora)}var b3=e=>({uSun:e.uSun,uSunColor:e.uSunColor,uAmbient:e.uAmbient,uSky:e.uSky});function x3(e,t,n,r){e.uWave.value.set(t.h,t.sb,t.lead,t.hollow),e.uWave2.value.set(t.z0,t.flow,n,r)}var S3=e=>{let t={CHOP_N:e.chop};return e.pixelChop&&(t.PIXEL_CHOP=1),e.fineDetail&&(t.FINE_DETAIL=1),e.envCube>0&&(t.ENV_CUBE=1),t},C3=e=>d3+e,w3=e=>d3+f3+e,T3=e=>p3+e.replace(`OUTPUT`,m3),E3=e=>d3+p3+e.replace(`OUTPUT`,m3),e6=[0,.2,.37,.54,.86,1];function t6(e){let t=new Float32Array(e+1),n=e6.map(t=>Math.round(t*e));for(let e=0;e<e6.length-1;e++){let r=n[e],i=n[e+1];for(let n=r;n<=i;n++)t[n]=e6[e]+(e6[e+1]-e6[e])*(n-r)/Math.max(1,i-r)}return t}var n6=.05,r6=.66,i6=5,a6=class e{constructor(t,r){n(this,`mesh`,void 0),n(this,`fringe`,void 0),n(this,`mat`,void 0),n(this,`fringeMat`,void 0),n(this,`time`,{value:0});let i=t.heroX,a=t6(t.heroV);this.mat=new fd({vertexShader:w3(s3),fragmentShader:E3(c3),defines:S3(t),uniforms:{...r},side:2}),this.mesh=new yl(e.sheet(0,i,i,a),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4;let o=new Float32Array(6).map((e,t)=>t/i6);this.fringeMat=new fd({vertexShader:w3(l3),fragmentShader:T3(u3),defines:{CHOP_N:t.chop},uniforms:{...r,uTime:this.time},side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.fringe=new yl(e.sheet(Math.floor(i*n6),Math.ceil(i*r6),i,o),this.fringeMat),this.fringe.frustumCulled=!1,this.fringe.renderOrder=14}static sheet(e,t,n,r){let i=t-e,a=r.length-1,o=new Float32Array((i+1)*(a+1)*2),s=0;for(let i=e;i<=t;i++)for(let e=0;e<=a;e++)o[s++]=i/n,o[s++]=r[e];let c=new Uint32Array(i*a*6);s=0;for(let e=0;e<i;e++)for(let t=0;t<a;t++){let n=e*(a+1)+t,r=n+a+1;c[s++]=n,c[s++]=r,c[s++]=n+1,c[s++]=r,c[s++]=r+1,c[s++]=n+1}let l=new gc;return l.setAttribute(`position`,new Es(new Float32Array((i+1)*(a+1)*3),3)),l.setAttribute(`aGrid`,new Es(o,2)),l.setIndex(new Es(c,1)),l}update(e){this.time.value=e}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.fringe.geometry.dispose(),this.fringeMat.dispose()}},o6=`// The shore, what floats in front of it and what flies over it.
attribute vec3 aTint;
attribute vec4 aBase; // x along the shore, mode, sway or speed, phase. Modes: src/render/scenery/builder.ts
attribute vec3 aWall; // metres along and up the wall, then what the face is made of
varying vec3 vWorld;
varying vec3 vTint;
varying vec3 vWall;

void main() {
  vec3 p = position;
  float cx = cameraPosition.x, mode = aBase.y;
  if (mode < 0.5 || mode > 3.5) {
    float rel = ahead(aBase.x + (mode > 4.5 ? uTime * aBase.z : 0.0));
    if (mode > 3.5 && mode < 4.5) {
      // A wheel turning about its hub, set at an angle so that it is seen from down the beach.
      float a = aWall.y + uTime * aBase.z;
      p += aWall.x * vec3(cos(a) * 0.60, sin(a), cos(a) * 0.80);
    } else if (mode < 0.5) {
      float gust = sin(uTime * 1.5 + aBase.w + aBase.x * 0.02) + 0.5 * sin(uTime * 2.7 + aBase.w * 2.0);
      p.x += aBase.z * gust * 0.26;
      p.y -= max(aBase.z - 1.0, 0.0) * gust * 0.35;
    }
    p.y *= grown(rel);
    p.x += cx + rel;
    p.z += uShore;
  } else if (mode < 1.5) {
    p.x += cx;
    // The surf line breathes up and down the sand.
    p.z += uShore + aBase.z * (sin(uTime * 0.7 + p.x * 0.021) * 2.2 + sin(p.x * 0.083 - uTime * 0.4) * 1.1);
  } else if (mode < 2.5) {
    p.xz += cameraPosition.xz;
  } else {
    float rel = aheadAfloat(aBase.x);
    p.y = p.y * grownAfloat(rel) + bob(aBase.x + p.x);
    p.x += cx + rel;
  }
  vWorld = p;
  vTint = aTint;
  vWall = aWall;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,s6=`uniform float uTime;
uniform vec2 uNight;
varying vec3 vWorld;
varying vec3 vTint;
varying vec3 vWall;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }

void main() {
  vec3 c = vTint, v = vWorld - cameraPosition;
  float dist = length(v), glow = 0.0;
  if (vWall.z > 0.5) {
    // Rows of windows drawn from the wall's own metres, or the blue glass between balcony slabs. They fade out before they are too small to draw cleanly.
    bool tower = vWall.z > 1.5;
    vec2 cell = tower ? vec2(vWall.x / 5.2, vWall.y / 4.2) : vec2(vWall.x / 3.4, vWall.y / 3.6), w = fwidth(cell), f = abs(fract(cell) - 0.5);
    float pane = smoothstep((tower ? 0.30 : 0.24) + w.y, (tower ? 0.30 : 0.24) - w.y, f.y);
    if (!tower) pane *= smoothstep(0.34 + w.x, 0.34 - w.x, f.x);
    float shown = 1.0 - smoothstep(0.25, 0.8, max(w.x, w.y));
    c = mix(c, c * vec3(0.34, 0.50, 0.60), mix(0.34, pane, shown) * 0.8);
    // After dark somebody is home behind every other one.
    float r = hash(floor(cell) + floor(vTint.xy * 40.0));
    vec3 lamp = r > 0.82 ? vec3(0.3, 1.0, 1.1) : r > 0.70 ? vec3(1.2, 0.35, 0.95) : vec3(1.25, 0.86, 0.40);
    float on = mix(0.30, pane * step(0.46, r), shown) * min(1.0, uNight.x * 1.6);
    c = mix(c, lamp, on); glow = on * 0.5;
  } else if (vWall.z < -2.5) {
    // Falling water and running lava: streaks that move along the face.
    float s = sin(vWall.x * 5.0 + sin(vWall.y * 0.35 + uTime * 2.2) * 0.8) * 0.5 + 0.5, r = fract(vWall.y * 0.09 + uTime * 0.55 + s * 0.4);
    c *= 0.72 + 0.55 * s * r; glow = 0.45;
  } else if (vWall.z < -1.5) {
    // A bulb in a row of bulbs: the light runs along.
    c *= 0.35 + 1.25 * step(0.5, fract(vWall.x - uTime * 0.9)); glow = 0.8;
  } else if (vWall.z < -0.5) glow = 0.8;
  vec3 far = applyFog(c, v / dist, dist);
  gl_FragColor = vec4(mix(far, c, glow), 1.0);
OUTPUT
}
`,c6=`// Everybody who came to watch: one upright picture each, turned to the camera.
attribute vec4 iPos;  // x along the shore, y, z, mode as in coast.vert.glsl
attribute vec4 iSize; // width, height, phase, kind (0 fan, 1 still, 2 firework, 3 neon, 4 bird)
attribute vec4 iUv;   // corner and size in the sheet
uniform float uCheer; // 0..1, how loud it is right now
varying vec2 vUv;
varying vec3 vWorld;
varying float vGlow;
varying float vCut;

void main() {
  float mode = iPos.w, kind = iSize.w, phase = iSize.z, t = uTime;
  bool afloat = mode > 2.5 && mode < 3.5;
  float rel = afloat ? aheadAfloat(iPos.x) : ahead(iPos.x + (mode > 4.5 ? t * 7.0 : 0.0));
  float grow = afloat ? grownAfloat(rel) : grown(rel);
  vec3 foot = vec3(cameraPosition.x + rel, iPos.y, iPos.z + (afloat ? 0.0 : uShore));
  if (afloat) foot.y = iPos.y * grow + bob(iPos.x);
  vec2 size = iSize.xy * grow;
  vGlow = kind > 1.5 && kind < 3.5 ? 1.0 : 0.0;
  vCut = 0.38;
  vec4 uv = iUv;

  if (kind < 0.5) {
    // Louder where the rider is passing, and a wave of it runs along the beach.
    float here = 1.0 - smoothstep(25.0, 130.0, abs(rel - 30.0)), wave = max(0.0, sin(rel * 0.045 - t * 1.6));
    float e = clamp(uCheer + here * 0.42 + wave * wave * 0.35, 0.0, 1.0), beat = sin(t * (5.0 + fract(phase) * 2.5) + phase);
    float joins = step(fract(phase * 7.3), 0.25 + e);
    foot.y += max(beat, 0.0) * joins * e * size.y * 0.24;
    uv.x += step(0.0, beat) * joins * uv.z;
  } else if (kind > 3.5) {
    uv.x += step(0.35, sin(t * 7.0 + phase)) * uv.z;
    foot.y += sin(t * 0.6 + phase) * 1.4;
    foot.x += sin(t * 0.21 + phase) * 9.0;
  } else if (vGlow > 0.5 && kind < 2.5) {
    float life = fract(t * 0.30 + phase), turn = floor(t * 0.30 + phase);
    foot.x += sin(turn * 7.7 + phase * 40.0) * 70.0;
    foot.y += cos(turn * 5.1 + phase * 30.0) * 14.0 - life * life * 9.0;
    size *= smoothstep(0.0, 0.22, life) * (0.8 + 0.4 * life);
    vCut = 0.38 + smoothstep(0.35, 0.85, life) * 0.7;
  }

  vec2 to = normalize(cameraPosition.xz - foot.xz);
  vec3 p = foot;
  p.xz += vec2(to.y, -to.x) * position.x * size.x;
  p.y += position.y * size.y;
  vWorld = p;
  vUv = uv.xy + vec2(position.x + 0.5, position.y) * uv.zw;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,l6=`uniform sampler2D uSheet; // colour already multiplied by alpha
uniform vec3 uLight;
varying vec2 vUv;
varying vec3 vWorld;
varying float vGlow;
varying float vCut;
void main() {
  vec4 s = texture2D(uSheet, vUv);
  if (s.a < vCut) discard;
  vec3 c = pow(s.rgb / s.a, vec3(2.2));
  vec3 v = vWorld - cameraPosition; float dist = length(v);
  vec3 far = applyFog(c * uLight, v / dist, dist);
  gl_FragColor = vec4(mix(far, c * 1.7, vGlow), 1.0);
OUTPUT
}
`,u6=`// Where things along the shore are, shared by the scenery and the crowd.
uniform float uShore; // z of the shoreline in the wave's frame
uniform float uTime;

// Metres ahead of the camera. Everything has its own place along the beach and wraps round in front:
// 300 m behind the camera is out of sight, so that is where it jumps to the far end.
float ahead(float x) { return mod(x - cameraPosition.x + 300.0, PERIOD) - 300.0; }
// Things on the water come round sooner.
float aheadAfloat(float x) { return mod(x - cameraPosition.x + 60.0, AFLOAT) - 60.0; }
// It grows out of the haze there instead of popping up.
float grown(float rel) { return 1.0 - smoothstep(PERIOD - 720.0, PERIOD - 330.0, rel); }
float grownAfloat(float rel) { return 1.0 - smoothstep(AFLOAT - 150.0, AFLOAT - 70.0, rel); }
// All that floats in one berth rises and rolls together, so a crew stays on its deck.
float bob(float x) {
  float n = floor(x / BERTH), side = x - (n + 0.5) * BERTH;
  return sin(uTime * 1.25 + n * 2.7) * 0.20 + sin(uTime * 0.8 + n * 1.3) * 0.13 + side * sin(uTime * 0.9 + n) * 0.045;
}
`,d6=new URL(`crowd-DEA4StD0.png`,import.meta.url).href,f6=1600,Y=6.5,p6=e=>e>-11?.5+Math.max(0,-e-3)*.075:1.1+(-Math.max(e,-60)-11)/49*4.6,X=e=>[1,3,5].map(t=>(parseInt(e.slice(t,t+2),16)/255)**2.2),m6=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],h6=X(`#ff4f7b`),g6=X(`#ffb21e`),_6=X(`#12c9c0`),v6=X(`#7a3ff2`),y6=X(`#fff8ec`),b6=X(`#f23a30`),x6=[h6,g6,_6,v6,b6,X(`#3aa0ff`),X(`#9be03a`)],Z={girl:0,cap:1,ten:2,heart:3,film:4,kid:5,finger:6,ring:7,guard:8,dj:9,rave:10,flower:11,scarf:12,penguin:13,penguin2:14,seal:15},S6=(e,t,n,r)=>[e/1024,1-(t+r)/1024,n/1024,r/1024],C6={jam:S6(0,769,512,62),big:S6(512,769,512,62),barrel:S6(0,833,512,62),night:S6(512,833,512,62),flamingo:S6(0,896,128,128),palm:S6(128,896,128,128),burst:S6(256,896,128,128),burst2:S6(384,896,128,128),balloons:S6(512,896,128,128),floatie:S6(640,896,128,128),gull:S6(768,896,128,128)},w6={potato:.42,low:.7,mid:1,high:1.25},T6=class{get triangles(){return this.idx.length/3+this.cards.length*2}constructor(e,t){n(this,`pos`,[]),n(this,`tint`,[]),n(this,`base`,[]),n(this,`wall`,[]),n(this,`idx`,[]),n(this,`cards`,[]),n(this,`x`,0),n(this,`mode`,0),n(this,`phase`,0),n(this,`rng`,void 0),n(this,`sun`,void 0),n(this,`amb`,void 0),n(this,`dark`,[.5,.4,.36]),this.rng=e,this.sun=t.propSun,this.amb=t.propAmbient}pick(e){return e[this.rng.int(0,e.length-1)]}vertex(e,t,n,r,i,a,o,s,c){this.pos.push(e,t,n),this.tint.push(r[0]*i[0],r[1]*i[1],r[2]*i[2]),this.base.push(this.x,this.mode,a,this.phase),this.wall.push(o,s,c)}light(e,t,n){let r=Math.hypot(e,t,n)||1,i=Math.max(0,(e*_3.x+t*_3.y+n*_3.z)/r),a=1.05+.2*t/r;return[this.amb[0]*a+this.sun[0]*i,this.amb[1]*a+this.sun[1]*i,this.amb[2]*a+this.sun[2]*i]}quad(e,t,n,r=[0,0,0,0],i=[0,0,0,0,0,0,0,0],a=0){let o=this.pos.length/3,s=a<0?[1.35,1.35,1.35]:this.light(n[0],n[1],n[2]);for(let n=0;n<4;n++){let o=e[n];this.vertex(o[0],o[1],o[2],t,s,r[n],i[n*2],i[n*2+1],a)}this.idx.push(o,o+1,o+2,o,o+2,o+3)}tri(e,t,n,r,i,a=0){let o=this.pos.length/3,s=a<0?[1.35,1.35,1.35]:this.light(i[0],i[1],i[2]);for(let i of[e,t,n])this.vertex(i[0],i[1],i[2],r,s,0,0,i[1],a);this.idx.push(o,o+1,o+2)}shadow(e,t,n,r){let i=Math.min(9,r/Math.tan(Math.asin(_3.y)))/Math.hypot(_3.x,_3.z),a=-_3.x*i,o=-_3.z*i,s=n/2,c=p6(t)+.2,l=p6(t+o)+.2,u=this.pos.length/3,d=this.dark,f=[1,1,1];for(let[n,r,i]of[[e-s,c,t+s],[e+s,c,t-s],[e+s+a,l,t-s+o],[e-s+a,l,t+s+o]])this.vertex(n,r,i,d,f,0,0,0,0);this.idx.push(u,u+1,u+2,u,u+2,u+3)}box(e,t,n,r,i,a,o,s=0){let c=t-e,l=a-i;this.quad([[e,n,a],[t,n,a],[t,r,a],[e,r,a]],o,[0,0,1],void 0,[0,n,c,n,c,r,0,r],s),this.quad([[e,n,i],[e,n,a],[e,r,a],[e,r,i]],o,[-1,0,0],void 0,[0,n,l,n,l,r,0,r],s),this.quad([[e,r,a],[t,r,a],[t,r,i],[e,r,i]],o,[0,1,0],void 0,void 0,s<0?s:0)}drum(e,t,n,r,i,a,o,s=8,c=0){for(let l=0;l<s;l++){let u=-.35+l/s*Math.PI*2,d=-.35+(l+1)/s*Math.PI*2,f=(u+d)/2;if(Math.cos(f)>.35&&Math.sin(f)<.1)continue;let p=[Math.cos(f)*(r-n),i-a,Math.sin(f)*(r-n)],m=Math.cos(u),h=Math.sin(u),g=Math.cos(d),_=Math.sin(d),v=o[l%o.length];a<.01?this.tri([e+m*i,n,t+h*i],[e+g*i,n,t+_*i],[e,r,t],v,p,c):this.quad([[e+m*i,n,t+h*i],[e+g*i,n,t+_*i],[e+g*a,r,t+_*a],[e+m*a,r,t+h*a]],v,p,void 0,[l*2,n,l*2+2,n,l*2+2,r,l*2,r],c)}}ball(e,t,n,r,i,a,o=8,s=4){for(let c=0;c<s;c++){let l=-Math.PI/2+c/s*Math.PI,u=-Math.PI/2+(c+1)/s*Math.PI;this.drum(e,n,t+Math.sin(l)*i,t+Math.sin(u)*i,Math.max(.02,Math.cos(l)*r),c===s-1?0:Math.cos(u)*r,a,o)}}string(e,t,n,r,i,a){for(let o=0;o<n;o++){let s=(o+.5)/n,c=e[0]+(t[0]-e[0])*s,l=e[1]+(t[1]-e[1])*s-r*4*s*(1-s),u=e[2]+(t[2]-e[2])*s,d=x6[o%x6.length];a===-2?this.quad([[c-i,l,u-i],[c,l-i,u],[c+i,l,u+i],[c,l+i,u]],d,[-1,0,1],void 0,[o*.25,0,o*.25,0,o*.25,0,o*.25,0],-2):this.tri([c-i,l,u-i],[c+i,l,u+i],[c,l-i*2,u],d,[-.6,.2,.8])}}card(e,t,n,r,i,a,o=1){this.cards.push({x:this.x+e,y:t,z:n,mode:this.mode,w:r,h:i,phase:this.rng.range(0,6.28),kind:o,uv:a})}fan(e,t,n,r,i=2.9){let a=e*2,o=i*this.rng.range(.92,1.08);this.card(t,n,r,2/3*o,o,S6(a%8*128,Math.floor(a/8)*192,128,192),0)}},E6=X(`#a8794e`),eb=X(`#6d4a30`);function tb(e,t,n,r,i,a=!1){let{rng:o}=e,s=o.range(-2.4,2.4),c=[.3,.2,.13];e.phase=o.range(0,6.28);let l=e=>t+s*e*e,u=t+s;for(let t=0;t<2;t++){let a=t/2,o=(t+1)/2,s=.36-.12*a,u=.36-.12*o;e.quad([[l(a)-s,r+i*a,n],[l(a)+s,r+i*a,n],[l(o)+u,r+i*o,n],[l(o)-u,r+i*o,n]],c,[-.5,0,1],[a*a,a*a,o*o,o*o])}if(a)for(let t=1;t<6;t++){let a=t/6.5;e.quad([[l(a)-.5,r+i*a,n+.1],[l(a)+.5,r+i*a+.4,n+.1],[l(a)+.5,r+i*a+.8,n+.1],[l(a)-.5,r+i*a+.4,n+.1]],t%2?h6:_6,[0,0,1],void 0,void 0,-1)}let d=r+i,f=o.range(0,6);for(let t=0;t<9;t++){let r=f+t/9*Math.PI*2,i=Math.cos(r),a=Math.sin(r),s=o.range(4.4,6),c=.8,l=o.range(.5,1.5),p=t%3==0?[.2,.44,.09]:[.07,.29,.09],m=[u+i*s*.55,d+l,n+a*s*.55],h=[u+i*s,d-o.range(.9,2.2),n+a*s],g=-a*c,_=i*c;e.quad([[u,d,n],[m[0]+g,m[1]-.35,m[2]+_],m,[m[0]-g,m[1]-.35,m[2]-_]],p,[i,1.4,a],[1,1.25,1.25,1.25]),e.quad([m,[m[0]+g,m[1]-.35,m[2]+_],h,[m[0]-g,m[1]-.35,m[2]-_]],p,[i,.8,a],[1.25,1.25,1.7,1.25])}e.phase=0}function nb(e,t,n,r=!1){let{rng:i}=e,a=i.range(15,20);for(let[o,s]of[1,.78,.6].entries()){let c=o===0?0:(o===1?-1:1)*i.range(3,5.5),l=t+i.range(-2.5,2.5);tb(e,c,l,n?p6(l):Y,a*s,r),n&&e.shadow(c,l,1.6,4)}}var rb=[`#ff8f86`,`#ffc36b`,`#6fdccb`,`#ffe3b0`,`#ff9fc4`,`#8fd0f5`,`#fff3dc`,`#c9a2f0`].map(X),ib=[`#fdf8f0`,`#fde8d4`,`#dcf5f5`,`#ffdcd4`].map(X);function ab(e,t,n=!1){let{rng:r}=e,i=r.range(24,44),a=r.range(13,30),o=e.pick(rb),s=[.95,.9,.82],c=Y,l=e.pick(x6),u=e.pick(x6),d=n?-1:0;e.box(-i/2,i/2,c,c+a*.78,t-22,t,o,1),e.box(-i*.34,i*.34,c+a*.78,c+a,t-22,t-2,o,1),e.box(-i/2-.4,i/2+.4,c+a*.78,c+a*.78+.9,t-22,t+.5,n?l:s,d);let f=r.next()<.5?0:r.range(-.3,.3)*i;e.box(f-1.8,f+1.8,c,c+a*1.28,t-3,t+1.4,s),n?(e.box(f-2.1,f-1.7,c+3,c+a*1.3,t+1,t+1.8,u,-1),e.box(f+1.7,f+2.1,c+3,c+a*1.3,t+1,t+1.8,u,-1),e.box(-i/2-.3,i/2+.3,c+4.2,c+4.9,t,t+.6,u,-1),r.next()<.6&&e.card(-i*.28,c+a*.86,t+2.5,a*.6,a*.6,r.next()<.5?C6.flamingo:C6.palm,3)):e.box(-i/2-.2,i/2+.2,c+3.6,c+4.3,t,t+2.2,e.pick(x6))}function ob(e,t,n=!1){let{rng:r}=e,i=r.range(20,34),a=r.range(48,118),o=e.pick(ib),s=r.next();e.box(-i/2,i/2,Y,a,t-24,t,o,2),s>.4&&e.box(-i*.3,i*.3,a,a+r.range(6,16),t-20,t-4,o,2),n&&e.box(-i/2-.5,i/2+.5,a-1,a+.8,t-24,t+.6,e.pick(x6),-1)}function sb(e,t,n=e.pick(x6),r=e.pick(x6),i=!1){let a=p6(t);e.shadow(0,t-1.5,5,4);for(let[n,r]of[[-1.9,0],[1.9,0],[-1.9,-3],[1.9,-3]])e.box(n-.17,n+.17,a-1,a+2.2,t+r-.17,t+r+.17,y6);e.box(-3.6,3.6,a+2.2,a+2.5,t-3.8,t+2.2,y6);for(let r=0;r<4;r++)e.box(-2+r,-1+r,a+2.5,a+5,t-3.4,t-.2,r%2?y6:n);e.box(-1.2,1.2,a+3.3,a+4.4,t-.3,t-.1,i?g6:[.1,.2,.24],i?-1:0);let o=a+5;e.quad([[-2.9,o,t+.8],[2.9,o,t+.8],[.6,o+1.5,t-1.8],[-.6,o+1.5,t-1.8]],r,[0,1,.8]),e.quad([[-2.9,o,t-4.4],[-2.9,o,t+.8],[-.6,o+1.5,t-1.8],[-.6,o+1.5,t-1.8]],r,[-.8,1,0]),e.quad([[3.4,a+2.4,t-1],[3.4,a+2.4,t+.8],[8,p6(t)+.1,t+.8],[8,p6(t)+.1,t-1]],y6,[.4,1,0]),e.box(2.9,3.05,o-2.5,o+4,t+.5,t+.65,y6),e.phase=1,e.quad([[3.05,o+2.3,t+.56],[5.9,o+2.4,t+.56],[5.9,o+3.9,t+.56],[3.05,o+4,t+.56]],b6,[0,.4,1],[0,1.2,1.2,0]),e.phase=0,e.fan(Z.guard,-2.4,a+2.5,t+1.4,3.1),e.rng.next()<.6&&e.fan(e.rng.next()<.5?Z.finger:Z.girl,1.6,a+2.5,t+1.5,2.9)}function cb(e,t,n){let r=e.pick(x6),i=e.rng.range(1.8,2.4),a=n+2.1,o=a+.85,s=e.rng.range(-.3,.3);e.shadow(-1.2,t-.4,2.8,1);for(let n=0;n<6;n++){let c=Math.PI*(.1+n/3),l=c+Math.PI/3;Math.sin(c+.5)<-.4&&Math.cos(c+.5)>0||e.tri([Math.cos(c)*i,a+Math.cos(c)*s,t+Math.sin(c)*i],[Math.cos(l)*i,a+Math.cos(l)*s,t+Math.sin(l)*i],[0,o,t],n%2?y6:r,[Math.cos(c+.5),1,Math.sin(c+.5)])}e.box(-.06,.06,n,a+.4,t-.06,t+.06,y6);let c=e.pick(x6),l=n+.18;e.quad([[1,l,t-.4],[2.2,l,t-.4],[2.2,l,t+2],[1,l,t+2]],c,[0,1,0])}function lb(e,t,n){let r=p6(t),i=n?-1:0;e.box(-11,11,r-1,r+2,t-9,t,X(`#2b1055`)),e.box(-11.2,11.2,r+1.6,r+2.2,t,t+.3,g6,i);for(let n=0;n<9;n++){let a=n/9*Math.PI,o=Math.PI*((n+1)/9),s=11.5,c=x6[n%x6.length];e.quad([[Math.cos(a)*s,r+2+Math.sin(a)*s*.95,t],[Math.cos(o)*s,r+2+Math.sin(o)*s*.95,t],[Math.cos(o)*8.9,r+2+Math.sin(o)*8.9*.95,t-3],[Math.cos(a)*8.9,r+2+Math.sin(a)*8.9*.95,t-3]],c,[0,.4,1],void 0,void 0,i),e.quad([[Math.cos(a)*8.9,r+2+Math.sin(a)*8.4,t-3],[Math.cos(o)*8.9,r+2+Math.sin(o)*8.4,t-3],[0,r+2,t-9],[0,r+2,t-9]],X(n%2?`#3a1a78`:`#54249c`),[0,0,1])}for(let n of[-14,12])e.box(n,n+2.6,r,r+7,t-3,t,X(`#1a1230`)),e.box(n+.4,n+2.2,r+1,r+3,t,t+.1,h6,i),e.box(n+.4,n+2.2,r+4,r+6,t,t+.1,_6,i);e.box(-2.4,2.4,r+2,r+3.4,t-3.4,t-2,_6,i),e.fan(Z.dj,0,r+2.6,t-3.6,3.8),e.fan(n?Z.rave:Z.girl,-5,r+2,t-2,3.4),e.fan(n?Z.rave:Z.heart,5,r+2,t-2,3.4),e.card(0,r+13.6,t-1,26,3.2,n?C6.night:C6.jam)}function ub(e,t,n){let r=e.pick(x6),i=e.pick(x6),a=t<-60?Y+.6:p6(t);e.box(-4,3,a+.8,a+4,t-2.4,t,r),e.box(3,4.6,a+.8,a+2.8,t-2.4,t,y6),e.box(-3,1.6,a+2,a+3.4,t,t+.1,n?g6:X(`#3a2030`),n?-1:0);for(let n=0;n<6;n++)e.quad([[-3.2+n*.85,a+3.6,t],[-2.35+n*.85,a+3.6,t],[-2.35+n*.85,a+3.2,t+1.5],[-3.2+n*.85,a+3.2,t+1.5]],n%2?y6:i,[0,1,.5]);e.box(-4,4.6,a,a+.8,t-2.2,t-.2,X(`#221a30`))}function db(e,t){let n=p6(t);for(let r of[-5,5])e.box(r-.1,r+.1,n,n+3.4,t-.1,t+.1,g6);e.box(-5,5,n+3,n+3.3,t,t+.05,y6),e.box(-5,5,n+1.7,n+1.85,t,t+.05,y6),e.ball(1.5,n+5,t,.55,.55,[y6,g6],6,3);for(let[r,i]of[Z.girl,Z.cap,Z.finger,Z.heart].entries())e.fan(i,-3.5+r*2.4,n,t+(r%2?2:-2.4),2.9)}function fb(e,t,n){let r=Y+.6;for(let n of[-10,10])e.box(n-.12,n+.12,r,r+6.4,t,t+.24,y6);e.string([-10,r+6.2,t+.2],[10,r+6.2,t+.2],16,.35,n?.34:.5,n?-2:0)}function pb(e,t,n,r=E6){let i=Y+.6;e.quad([[-n-4,p6(-11)+.2,-11],[n-3,p6(-11)+.2,-11],[n-3,p6(-58)+.2,-58],[-n-4,p6(-58)+.2,-58]],e.dark,[0,1,0]),e.box(-n,n,i,i+.7,-64,t,r),e.box(-n-.1,-n+.1,i+.7,i+1.7,-64,t,y6);for(let r=-46;r<=t;r+=9)for(let t of[-n+.4,n-.9])e.box(t,t+.6,-2,i,r-.6,r,eb)}function mb(e,t,n,r=!1){e.mode=3;let i=e.pick(x6),a=e.pick(x6);e.quad([[-5,-.4,t+1.5],[3.5,-.4,t+1.5],[5,1.5,t+1.7],[-5,1.2,t+1.8]],i,[0,-.1,1]),e.quad([[-5,-.4,t-1.4],[-5,-.4,t+1.5],[-5,1.2,t+1.8],[-5,1.2,t-1.8]],i,[-1,0,0]),e.quad([[-5,.9,t+1.83],[4.75,1.15,t+1.83],[5,1.5,t+1.83],[-5,1.2,t+1.83]],y6,[0,0,1]),e.quad([[-5,1.2,t+1.8],[5,1.5,t+1.7],[5,1.5,t-1.7],[-5,1.2,t-1.8]],X(`#e8c79a`),[0,1,0]);for(let n of[-3,1.6])for(let r of[-1.4,1.4])e.box(n-.06,n+.06,1.2,4.5,t+r-.06,t+r+.06,y6);for(let n=0;n<5;n++)e.box(-3.4+n*1.08,-2.32+n*1.08,4.5,4.72,t-1.8,t+1.8,n%2?y6:a,r?-1:0);e.string([-4.8,4.4,t+1.9],[3.6,4.4,t+1.9],9,.2,.28,r?-2:0),n.forEach((r,i)=>e.fan(r,-4+i*(7.4/n.length),1.3,t+(i%2?1:1.5),2.6))}function hb(e,t,n,r=b6){e.mode=3,e.quad([[-1.6,-.2,t+.6],[1.2,-.2,t+.6],[2,.8,t+.2],[-1.6,.6,t+.6]],r,[0,0,1]),e.quad([[-1.6,-.2,t-.6],[-1.6,-.2,t+.6],[-1.6,.6,t+.6],[-1.6,.6,t-.6]],y6,[-1,0,0]),e.quad([[-1.6,.6,t+.6],[2,.8,t+.2],[2,.8,t-.2],[-1.6,.6,t-.6]],y6,[0,1,0]),e.box(.5,.8,.6,1.5,t-.5,t+.5,r),e.fan(n,-.4,.5,t+.3,2.5)}function gb(e,t,n,r){e.mode=3,e.card(0,-.3,t,r,r,C6.floatie,1),e.fan(n,-r*.06,r*.1,t-.3,2.2)}function _b(e,t,n){e.mode=3,e.drum(0,t,-.4,1,.9,.7,[b6,y6],6),e.drum(0,t,1,3,.35,.1,[y6,b6],5),e.box(-.25,.25,3,3.5,t-.25,t+.25,g6,n?-1:0)}function vb(e,t,n){e.mode=3;let r=e.pick(x6);e.quad([[-6,.9,t+.7],[-4.6,-.3,t+.6],[4.6,-.3,t+.6],[6,.9,t+.7]],r,[0,0,1]),e.quad([[-6,.9,t+.7],[6,.9,t+.7],[6,.9,t-.7],[-6,.9,t-.7]],E6,[0,1,0]),e.quad([[-5,.55,t+.74],[5,.55,t+.74],[5.6,.85,t+.74],[-5.6,.85,t+.74]],y6,[0,0,1]),e.box(-3.4,3.4,.1,.45,t+3,t+3.4,y6);for(let n of[-2.2,2])e.box(n,n+.2,.7,.9,t,t+3.2,E6);for(let r=0;r<n;r++)e.fan(r%2?Z.flower:Z.finger,-3.6+r*2.4,.4,t+.3,2.3)}function yb(e,t,n,r,i){e.mode=3;let a=[X(`#f4fbff`),X(`#cdeafb`),X(`#e2f4ff`)],o=[X(`#7fc8ee`),X(`#9ad8f4`)];e.drum(0,t,-.6,.6,n*1.06,n,o,7),e.drum(0,t,.6,1.3,n,n*.9,a,7),e.quad([[-n,1.3,t+n*.7],[n*.9,1.3,t+n*.7],[n*.7,1.3,t-n*.7],[-n*.7,1.3,t-n*.7]],a[0],[0,1,0]),r>2&&e.drum(n*.35,t-n*.3,1.2,r,n*.55,0,a,5),i.forEach((r,a)=>e.fan(r,-n*.7+a*(n*1.2/i.length),1.2,t+n*.4,2.5))}function bb(e,t,n,r){let i=r+n+4,a=[-.8,.1,.6],o=[.12,.12,.12,.12];e.mode=4;let s=[0,i,t],c=[s,s,s,s],l=(t,n,r,i)=>{for(let s=0;s<28;s++){let l=s/28*Math.PI*2,u=(s+1)/28*Math.PI*2;e.quad(c,r(s),a,o,[t,l,n,l,n,u,t,u],i)}};l(n-.5,n+.5,()=>y6,0),l(n*.72,n*.75,()=>h6,0),l(n+.5,n+1,e=>x6[e%x6.length],-1);for(let t=0;t<14;t++){let r=t/14*Math.PI*2,i=x6[t%x6.length],s=.03;e.quad(c,y6,a,o,[0,r,n,r-s*.4,n,r+s*.4,0,r+s]);for(let[t,s,l]of[[0,1.9,i],[1,.9,y6]]){let i=[];for(let e of[.2,1.77,3.34,4.91]){let t=Math.cos(r)*n+Math.cos(e+r)*s,a=Math.sin(r)*n+Math.sin(e+r)*s;i.push(Math.hypot(t,a),Math.atan2(a,t))}for(let e=3;e<8;e+=2){for(;i[e]-i[1]>Math.PI;)i[e]-=Math.PI*2;for(;i[e]-i[1]<-Math.PI;)i[e]+=Math.PI*2}e.quad(c,l,[a[0],a[1]+t*.2,a[2]],o,i)}}e.mode=0;for(let a of[-1,1])for(let o of[-1.6,1.6])e.quad([[o-.5,i,t+o],[o+.5,i,t+o],[a*n*.34+.6+o,r,t+a*n*.42+o],[a*n*.34-.6+o,r,t+a*n*.42+o]],y6,[-.7,0,.7])}function xb(e,t,n,r,i,a){e.drum(0,t,n,n+i*.4,r,r,[a,y6],12),e.drum(0,t,n+i*.4,n+i,r*1.18,0,[y6,a],12),e.box(-.1,.1,n+i,n+i+2.4,t-.1,t+.1,y6),e.tri([.1,n+i+2.4,t],[.1,n+i+1.2,t],[2.4,n+i+1.8,t],e.pick(x6),[0,0,1])}function Sb(e,t,n,r){let i=e=>Y+6+26*Math.abs(Math.sin(e*Math.PI*2.5+.5))**1.6*(1-e*.45),a=e=>t+Math.sin(e*9)*5;for(let t=0;t<44;t++){let o=t/44,s=(t+1)/44,c=(o-.5)*r,l=(s-.5)*r;e.quad([[c,i(o),a(o)+1],[l,i(s),a(s)+1],[l,i(s)+.9,a(s)-1],[c,i(o)+.9,a(o)-1]],n,[0,1,.8]),e.quad([[c,i(o)+1,a(o)+1.1],[l,i(s)+1,a(s)+1.1],[l,i(s)+1.5,a(s)+1.1],[c,i(o)+1.5,a(o)+1.1]],g6,[0,0,1],void 0,[t*.5,0,t*.5+.5,0,t*.5+.5,0,t*.5,0],-2),t%2==0&&e.box(c-.25,c+.25,Y,i(o),a(o)-.3,a(o)+.3,y6)}}function Cb(e,t,n,r){let i=e.rng.range(3,4.6),a=3.2,o=X(`#c9a052`),s=X(`#8d5f38`);for(let r of[-i+.4,i-.7])e.box(r,r+.4,n-2,n+1.6,t-1,t-.6,eb);if(e.box(-i,i,n+1.4,n+1.4+a,t-5,t,s),e.box(-i*.3,i*.3,n+1.6,n+1.2+a,t,t+.1,g6,-1),e.quad([[-i-1.2,n+1+a,t+1.4],[i+1.2,n+1+a,t+1.4],[i*.4,n+5+a,t-2.5],[-i*.4,n+5+a,t-2.5]],o,[0,1,1]),e.quad([[-i-1.2,n+1+a,t-6],[-i-1.2,n+1+a,t+1.4],[-i*.4,n+5+a,t-2.5],[-i*.4,n+5+a,t-2.5]],m6(o,.8),[-1,.8,0]),r)for(let r of[-i-2.4,i+2.4])wb(e,r,n,t+2)}function wb(e,t,n,r){e.box(t-.1,t+.1,n,n+3.4,r-.1,r+.1,eb),e.phase=e.rng.range(0,6),e.quad([[t-.5,n+3.4,r],[t+.5,n+3.4,r],[t+.25,n+4.3,r],[t,n+5.2,r]],X(`#ff8a1f`),[0,0,1],[0,0,1,1.6],void 0,-1),e.quad([[t-.25,n+3.4,r+.05],[t+.25,n+3.4,r+.05],[t+.12,n+4,r+.05],[t,n+4.4,r+.05]],X(`#ffe36b`),[0,0,1],[0,0,1,1.4],void 0,-1),e.phase=0}function Tb(e,t,n,r,i,a){let o=a?.58:1;e.drum(0,t,Y-3,Y+r*o,n,a?n*(1-o)*.95:0,i,9),a&&e.drum(0,t,Y+r*o,Y+r,n*(1-o)*1.02,0,a,9)}function Eb(e,t,n){let r=X(`#5d5148`),i=X(`#3f8a35`);e.drum(-17,t-12,2,Y+n*.9,17,12,[r,m6(r,.8)],8),e.drum(17,t-12,2,Y+n,18,12,[m6(r,.9),r],8),e.box(-10,10,2,Y+n*.86,t-20,t-9,m6(r,.7)),e.drum(-17,t-12,Y+n*.9,Y+n*1.1,13,6,[i,m6(i,.7)],8),e.drum(17,t-12,Y+n,Y+n*1.2,13,6,[i,m6(i,.7)],8);let a=Y+n*.88;e.quad([[-6,4,t-3],[6,4,t-3],[5,a,t-9],[-5,a,t-9]],X(`#dff6ff`),[0,0,1],void 0,[0,0,12,0,12,a,0,a],-3)}function e8(e,t){let n=p6(t),r=e.rng.range(3,4.2),i=X(`#f2faff`),a=X(`#cfe8f8`);e.drum(0,t,n,n+r*.5,r,r*.88,[i,a],9),e.drum(0,t,n+r*.5,n+r*.85,r*.88,r*.52,[a,i],9),e.drum(0,t,n+r*.85,n+r,r*.52,0,[i,a],9),e.box(-r-1.4,-r+.6,n,n+1.7,t-.9,t+.9,a),e.box(-r-1.45,-r-1.4,n,n+1.3,t-.6,t+.6,g6,-1)}function t8(e,t,n,r){for(let i=0;i<6;i++)e.drum(0,t,n+r*i/6,n+r*(i+1)/6,3.4-i*.22,3.18-i*.22,[i%2?y6:b6],9);e.drum(0,t,n+r,n+r+2.6,1.8,1.8,[g6],8,-1),e.drum(0,t,n+r+2.6,n+r+4.6,2.6,0,[b6],8)}var n8=Math.PI/180;function r8(e,t){e.dark=t.shade,e.mode=1;let n=[-400,-120,0,50,110,180,270,380,520,720,1e3,1500,2600,6500],r=[[6,.02,-3,.5,t.surf,1],[-3,.48,-11,1.1,t.wet,.6],[-11,1.1,-60,Y-.8,t.sand,0],[-60,Y-.8,-60.2,Y+.6,t.wall,0],[-60.2,Y+.6,-72,Y+.6,t.walk,0],[-72,Y,-86,Y+.6,t.plants,0],[-86,Y,-420,Y,t.back,0]];for(let[t,i,a,o,s,c]of r)for(let r=0;r<n.length-1;r++){let l=n[r],u=n[r+1],d=c===1?.6:0;e.quad([[l,i,t],[u,i,t],[u,o,a],[l,o,a]],s,[0,Math.abs(t-a),o-i],[c,c,d,d])}if(t.litWall)for(let t=1;t<11;t++)e.quad([[n[t],Y+.35,-59.9],[n[t+1],Y+.35,-59.9],[n[t+1],Y+.75,-59.9],[n[t],Y+.75,-59.9]],h6,[0,0,1],void 0,void 0,-1);e.mode=0}function i8(e,t,n){let{rng:r}=e;e.mode=2;for(let i=0;i<40;i++){let a=-(4+62*((i+r.next())/40))*n8,o=3600+r.range(0,700),s=.35+.65*Math.exp(-(((a/n8+24)/13)**2)),c=r.range(90,330)*s,l=r.range(34,70),u=Math.cos(a)*o,d=Math.sin(a)*o,f=Math.sin(a)*l,p=Math.cos(a)*l;if(e.quad([[u+f,0,d-p],[u-f,0,d+p],[u-f,c,d+p],[u+f,c,d-p]],t,[-.2,0,1]),n)for(let t=0;t<3;t++){let t=c*r.range(.2,.95),n=r.range(.3,.9);e.quad([[u+f*n,t,d-p*n],[u-f*n,t,d+p*n],[u-f*n,t+7,d+p*n],[u+f*n,t+7,d-p*n]],e.pick([g6,h6,_6]),[0,0,1],void 0,void 0,-1)}}e.mode=0}function a8(e,t,n,r,i,a,o,s=!1){e.mode=2;let c=-t*n8,l=Math.cos(c)*n,u=Math.sin(c)*n,d=-Math.sin(c),f=Math.cos(c),p=o?.62:1,m=s?.13:.02,h=1,g=(e,t)=>[(l+d*e*r)*h,t*i*h,(u+f*e*r)*h],_=e=>m+(1-m)*(1-e)**1.35;for(let t=0;t<9;t++){let n=-1+2*t/9,r=-1+2*(t+1)/9,i=.78+.3*e.rng.next(),c=.75+.35*(t*7%3)/2;for(let t=0;t<3;t++){let o=p*t/3,s=p*(t+1)/3;e.quad([g(n*_(o),o),g(r*_(o),o),g(r*_(s),s),g(n*_(s),s)],m6(a,c*i),[-.4,.3,.8])}if(h=.96,o)e.quad([g(n*_(p)*1.03,p-t%2*.09),g(r*_(p)*1.03,p-(t+1)%2*.09),g(r*.03,1),g(n*.03,1)],m6(o,.8+.25*i),[-.4,.3,.8]);else if(s&&(t===2||t===4||t===5||t===7)){let i=(n+r)/2,a=[0,0,.35,0,.72,.5,0,.42][t],o=.03;for(let t=0;t<4;t++){let n=1-a*t/4,r=1-a*(t+1)/4;e.quad([g(i*_(n)-o,n),g(i*_(n)+o,n),g(i*_(r)+o*1.5,r),g(i*_(r)-o*1.5,r)],X(t<2?`#ff9a2e`:`#ff4a1c`),[0,0,1],void 0,[0,n*60,2,n*60,2,r*60,0,r*60],-3)}}h=1}if(s)for(let t=0;t<9;t++){let n=1.02+t*.075,r=.1+t*.045,i=t*t*.012,a=m6(X(t<2?`#ff9a5e`:`#a99bb0`),1-t*.03);for(let t=0;t<6;t++){let o=t/6*Math.PI*2,s=(t+1)/6*Math.PI*2;e.quad([g(i,n),g(i+Math.cos(o)*r,n+Math.sin(o)*r*.75),g(i+Math.cos(s)*r,n+Math.sin(s)*r*.75),g(i,n)],a,[-.3,.5+Math.sin(o),.6])}}e.mode=0}function o8(e,t,n,r,i=C6.big){e.mode=5;let a=e=>7*Math.sqrt(Math.max(0,1-(e*2-1)**2));for(let r=0;r<7;r++)for(let i=0;i<8;i++){let o=r/7,s=(r+1)/7,c=i/8*Math.PI*2,l=(i+1)/8*Math.PI*2,u=-17+o*34,d=-17+s*34,f=i%2?y6:h6;e.quad([[u,t+Math.sin(c)*a(o),n+Math.cos(c)*a(o)],[d,t+Math.sin(c)*a(s),n+Math.cos(c)*a(s)],[d,t+Math.sin(l)*a(s),n+Math.cos(l)*a(s)],[u,t+Math.sin(l)*a(o),n+Math.cos(l)*a(o)]],f,[o-.5,Math.sin((c+l)/2),Math.cos((c+l)/2)],[7,7,7,7])}for(let r of[-1,1])e.quad([[-15,t,n],[-21,t+r*7,n],[-18,t+r*7,n],[-10,t+r*3,n]],g6,[0,.4,1],[7,7,7,7]);e.box(-3,4,t-9,t-6.8,n-1,n+1,r?g6:v6,r?-1:0);for(let t=e.base.length-48;t<e.base.length;t+=4)e.base[t+2]=7;e.card(0,t-17,n,44,5.4,i),e.mode=0}function s8(e,t,n){let r=new T6(t,e.look),i=(e,i,a=.35,o=0)=>{let s=Math.max(1,Math.round(e*n));for(let e=0;e<s;e++)r.mode=0,r.x=(e+.5+o+t.range(-a,a))/s*f6,i(e);r.x=0},a=(e,t)=>{r.mode=0,r.x=e*f6,t(),r.x=0},o=(e,i,a,o,s=2.9)=>{let c=t.range(0,9);for(let l=t.range(0,e);l<f6;l+=e/n*t.range(.5,1.5)){if(Math.sin(l*.045+c)+.6*Math.sin(l*.017+c*2)<-.75)continue;let e=-t.range(i,a);r.fan(r.pick(o),l,e<-60?Y+.6:p6(e),e,s)}},s=(e,i)=>{let a=e.map((e,t)=>t),o=0;for(let s=0;s<26;s++)if(!(t.next()>i*(.6+.4*n))){if(o%a.length===0)for(let e=a.length-1;e>0;e--){let n=t.int(0,e);[a[e],a[n]]=[a[n],a[e]]}r.mode=3,r.x=(s+.5)*16,e[a[o++%a.length]]()}r.mode=0,r.x=0},c=()=>-t.range(25,33),l=()=>-t.range(32,44),u=[Z.girl,Z.cap,Z.ten,Z.heart,Z.film,Z.kid,Z.finger,Z.ring],d=e=>i(e,()=>r.card(0,t.range(14,34),-t.range(-30,40),4.4,4.4,C6.gull,4));return{flamingo:()=>{r8(r,{surf:[1,1,.98],wet:X(`#d9b083`),sand:X(`#ffe2a8`),wall:X(`#ff9fb4`),walk:X(`#ffc27a`),plants:X(`#4fa83c`),back:X(`#b9b0a2`),shade:X(`#c99a6c`)}),i(27,()=>ab(r,-88-t.range(0,10)),.12),i(20,()=>ob(r,-150-t.range(0,130))),i(20,()=>nb(r,-t.range(64,77),!1)),i(9,()=>nb(r,-t.range(34,52),!0)),i(13,()=>sb(r,-17),.2),i(100,()=>{let e=-t.range(18,52);cb(r,e,p6(e))}),i(12,()=>ub(r,-64,!1)),i(7,()=>db(r,-t.range(24,32))),i(16,()=>fb(r,-61,!1),.1);for(let e of[.09,.42,.75])a(e+t.range(0,.08),()=>lb(r,-t.range(30,34),!1));a(.26,()=>{pb(r,14,4);for(let e=0;e<9;e++)r.fan(r.pick(u),-3.2,Y+1.3,13-e*3.4,2.9);r.card(-4,Y+5,12,18,2.2,C6.barrel)}),i(18,()=>r.card(t.range(-3,3),t.range(9,14),-t.range(20,60),4.6,4.6,C6.balloons)),d(16),o(2.1,1,6,u,3),o(3,8,20,u),o(4.4,22,52,u),o(4,62,70,u);for(let e of[.1,.55])a(e,()=>o8(r,t.range(40,50),-t.range(20,50),!1,e<.5?C6.big:C6.jam));s([()=>mb(r,l(),[Z.girl,Z.finger,Z.cap,Z.ten]),()=>mb(r,c()-4,[Z.heart,Z.film,Z.kid,Z.dj]),()=>hb(r,c(),Z.guard),()=>gb(r,c(),Z.heart,5.4),()=>gb(r,l(),Z.girl,6.2),()=>_b(r,-24,!1),()=>gb(r,c(),Z.ring,4.6)],.74),i8(r,[.4,.52,.68],!1)},neon:()=>{r8(r,{surf:X(`#ffd6f4`),wet:X(`#6a4a86`),sand:X(`#b58bb0`),wall:X(`#6a3c9a`),walk:X(`#8a5aa8`),plants:X(`#2c5a4a`),back:X(`#3a2f5a`),shade:X(`#3a2350`),litWall:!0}),i(29,()=>ab(r,-88-t.range(0,10),!0),.12),i(20,()=>ob(r,-150-t.range(0,130),!0)),i(18,()=>nb(r,-t.range(64,77),!1,!0)),i(8,()=>nb(r,-t.range(34,52),!0,!0)),i(9,()=>sb(r,-17,h6,_6,!0),.2),i(14,()=>ub(r,-64,!0)),i(24,()=>fb(r,-61,!0),.1),i(26,()=>{let e=p6(-26);r.box(-.1,.1,e,e+6,-26,-25.8,y6),r.string([0,e+5.8,-26],[30,e+5.8,-26-t.range(-6,6)],14,.4,.36,-2)});for(let e of[.06,.3,.55,.8])a(e+t.range(0,.08),()=>lb(r,-t.range(28,33),!0));i(16,e=>r.card(t.range(-30,30),t.range(66,120),-t.range(110,220),74,74,e%2?C6.burst:C6.burst2,2));let e=[Z.rave,Z.rave,Z.rave,Z.dj,Z.film,Z.girl,Z.heart,Z.finger];o(2.1,1,6,e,3),o(2.8,8,22,e),o(4,24,50,e),o(4,62,70,e),a(.35,()=>o8(r,46,-40,!0,C6.night)),a(.85,()=>o8(r,42,-30,!0,C6.big)),s([()=>mb(r,l(),[Z.rave,Z.dj,Z.rave,Z.girl],!0),()=>mb(r,c()-4,[Z.rave,Z.heart,Z.rave],!0),()=>hb(r,c(),Z.guard,h6),()=>_b(r,-24,!0),()=>gb(r,c(),Z.rave,5.4)],.72),i8(r,[.1,.07,.26],!0)},volcano:()=>{let e=[`#3f9a2e`,`#2f7f33`,`#56b03a`,`#2a6f3a`].map(X);r8(r,{surf:[1,1,.96],wet:X(`#6e5a4c`),sand:X(`#e8bd7c`),wall:X(`#6f8f3a`),walk:X(`#7fae3c`),plants:X(`#2f7f2c`),back:X(`#2f6f30`),shade:X(`#8a6a44`)}),a8(r,27,3e3,1250,700,X(`#6a4a52`),null,!0),a8(r,52,3300,1300,420,X(`#4a7a55`),null),a8(r,9,3600,1100,300,X(`#57866a`),null),i(26,()=>Tb(r,-t.range(130,260),t.range(50,90),t.range(30,86),e)),i(20,()=>Tb(r,-t.range(92,110),t.range(16,30),t.range(12,26),e));for(let e of[.12,.45,.78])a(e+t.range(0,.1),()=>Eb(r,-84,t.range(34,46)));i(52,()=>nb(r,-t.range(48,80),!1)),i(20,()=>nb(r,-t.range(26,46),!0)),i(30,()=>{let e=-t.range(30,46);Cb(r,e,p6(e),!0)}),i(30,()=>wb(r,0,p6(-12),-12),.1),i(5,()=>sb(r,-17,g6,X(`#3f9a2e`)),.2),d(12);let n=[Z.flower,Z.flower,Z.flower,Z.finger,Z.kid,Z.heart,Z.girl,Z.ten];o(2.4,1,6,n,3),o(3.4,8,22,n),o(6,24,44,n),s([()=>vb(r,c(),3),()=>vb(r,l(),4),()=>vb(r,c()-3,3),()=>hb(r,c(),Z.guard,g6),()=>gb(r,c(),Z.flower,5),()=>mb(r,l(),[Z.flower,Z.finger,Z.flower])],.66)},carnival:()=>{r8(r,{surf:X(`#ffe9dc`),wet:X(`#b88a80`),sand:X(`#f5c48e`),wall:X(`#c2607c`),walk:X(`#b87a58`),plants:X(`#6a4a72`),back:X(`#7a5a78`),shade:X(`#8a5a62`),litWall:!0});for(let e of[.1,.43,.76])a(e,()=>{pb(r,12,9,X(`#b06a48`)),bb(r,-14,26,Y+1.3);for(let e=0;e<9;e++)r.fan(r.pick(u),-8.4,Y+1.3,11-e*2.6,2.9);r.card(-9.5,Y+6,8,20,2.4,C6.jam)}),a(e+.12,()=>Sb(r,-94,t.next()<.5?h6:_6,150)),a(e+.2,()=>{r.box(-1.6,1.6,Y,Y+62,-78,-75,v6);for(let e=0;e<12;e++)r.quad([[-1.9,Y+3+e*5,-74.8],[1.9,Y+3+e*5,-74.8],[1.9,Y+5+e*5,-74.8],[-1.9,Y+5+e*5,-74.8]],x6[e%7],[0,0,1],void 0,[e*.25,0,e*.25,0,e*.25,0,e*.25,0],-2);r.drum(0,-76,Y+62*.6,Y+62*.6+2.4,5,5,[g6,b6],10)});i(26,()=>{let e=-t.range(66,80);xb(r,e,Y+.6,t.range(6,11),t.range(9,17),r.pick(x6))}),i(34,()=>{let e=-t.range(26,50);xb(r,e,p6(e),t.range(2.4,3.6),t.range(4,5.6),r.pick(x6))}),i(12,()=>ab(r,-112,!1),.2),i(8,()=>sb(r,-17),.2),i(34,()=>fb(r,-61,!0),.1),i(26,()=>r.card(t.range(-3,3),t.range(9,26),-t.range(10,60),4.8,4.8,C6.balloons)),o(2.2,1,6,u,3),o(3,8,22,u),o(4.6,24,50,u),o(3,61,66,u),d(12),a(.3,()=>o8(r,58,-60,!1,C6.big)),s([()=>mb(r,l(),[Z.kid,Z.ten,Z.cap,Z.girl],!0),()=>gb(r,c(),Z.ring,5),()=>gb(r,l(),Z.girl,6),()=>hb(r,c(),Z.guard,v6),()=>_b(r,-24,!0)],.66),i8(r,[.42,.24,.46],!0)},penguin:()=>{let e=[`#f2f9ff`,`#d3e8f8`,`#e6f3ff`].map(X),n=[`#6f86a8`,`#5a7196`,`#8197b8`].map(X);r8(r,{surf:[1,1,1],wet:X(`#a8cfe6`),sand:X(`#eef7ff`),wall:X(`#a9d8f2`),walk:X(`#dcefff`),plants:X(`#c4def2`),back:X(`#dbeaf8`),shade:X(`#a9c4e2`)});for(let[e,t,n]of[[8,900,420],[19,1300,760],[33,1100,560],[47,1500,880],[64,1200,520]])a8(r,e,3300,t,n,X(`#5d77a6`),X(`#f4faff`));i(26,()=>Tb(r,-t.range(130,240),t.range(40,80),t.range(36,96),n,e)),i(34,()=>r.drum(0,-t.range(66,84),Y-1,Y+t.range(6,17),t.range(9,17),t.range(5,9),[X(`#bfe4f8`),X(`#e6f6ff`),X(`#8fcaec`)],7)),i(36,()=>e8(r,-t.range(28,52)));for(let e of[.2,.7])a(e+t.range(0,.1),()=>t8(r,-56,Y-1,26));i(56,()=>{let e=-t.range(50,74),n=t.range(7,13),i=e<-60?Y:p6(e);for(let t=0;t<3;t++)r.drum(0,e,i+n*(.1+t*.26),i+n*(.5+t*.25),n*(.3-t*.07),0,[X(`#2f7a68`),X(`#dff2ff`),X(`#256656`)],7)}),i(6,()=>sb(r,-17,b6,_6,!0),.2),i(20,()=>fb(r,-60,!0),.1);let u=[Z.penguin,Z.penguin2,Z.penguin,Z.penguin2,Z.penguin,Z.scarf,Z.seal];o(2,1,6,u,2.7),o(2.6,8,22,u,2.6),o(4.4,24,50,u,2.6),a(.4,()=>o8(r,46,-40,!0,C6.big)),d(10),s([()=>yb(r,c()-2,t.range(3.4,5),0,[Z.penguin,Z.penguin2,Z.penguin]),()=>yb(r,l(),t.range(5,7),t.range(6,11),[Z.penguin,Z.seal,Z.penguin2]),()=>yb(r,c(),3,0,[Z.seal]),()=>yb(r,l(),6,7,[Z.penguin2,Z.scarf,Z.penguin]),()=>hb(r,c(),Z.penguin2,_6),()=>mb(r,l(),[Z.scarf,Z.penguin,Z.scarf],!0)],.74)}}[e.id](),r}var c8=90;function l8(e){let t=Math.max(0,e.t-.25)*7;return-(c8-38*(1-Math.exp(-t/38)))}var u8=null,d8=class{constructor(e,t,r){n(this,`group`,new uo),n(this,`cheer`,{value:0}),n(this,`mat`,void 0),n(this,`crowdMat`,void 0),n(this,`mesh`,void 0),n(this,`crowd`,void 0),n(this,`texture`,new ta),n(this,`shore`,{value:-90}),n(this,`time`,{value:0}),n(this,`light`,{value:new V}),n(this,`few`,void 0),n(this,`gone`,!1),this.few=w6[t];let i={PERIOD:f6.toFixed(1),AFLOAT:416 .toFixed(1),BERTH:16 .toFixed(1)},a={...b3(e),uShore:this.shore,uTime:this.time};this.mat=new fd({vertexShader:u6+o6,fragmentShader:T3(s6),defines:i,uniforms:{...a,uNight:e.uNight},side:2}),this.crowdMat=new fd({vertexShader:u6+c6,fragmentShader:T3(l6),defines:i,uniforms:{...a,uSheet:{value:this.texture},uLight:this.light,uCheer:this.cheer},side:2}),this.texture.premultiplyAlpha=!0,this.texture.anisotropy=r,this.texture.generateMipmaps=!0,this.texture.minFilter=Ee,this.mesh=new yl(new gc,this.mat),this.crowd=new yl(new np,this.crowdMat);for(let e of[this.mesh,this.crowd])e.frustumCulled=!1,e.renderOrder=8,this.group.add(e);this.crowd.visible=!1,u8||(u8=new Image,u8.decoding=`async`,u8.src=d6);let o=()=>{this.gone||(this.texture.image=u8,this.texture.needsUpdate=!0,this.crowd.visible=!0)};u8.complete&&u8.naturalWidth>0?o():u8.addEventListener(`load`,o,{once:!0})}arrive(e,t){let n=r[e],i=s8(n,new tv(t),this.few),a=new gc;a.setAttribute(`position`,new nc(i.pos,3)),a.setAttribute(`aTint`,new nc(i.tint,3)),a.setAttribute(`aBase`,new nc(i.base,4)),a.setAttribute(`aWall`,new nc(i.wall,3)),a.setIndex(i.idx),this.mesh.geometry.dispose(),this.mesh.geometry=a,this.crowd.geometry.dispose(),this.crowd.geometry=f8(i.cards);let{propAmbient:o,propSun:s}=n.look;this.light.value.set(o[0]*1.1+s[0]*.62,o[1]*1.1+s[1]*.62,o[2]*1.1+s[2]*.62)}get textureBytes(){return 5620367.36}update(e,t){this.shore.value=l8(e),this.time.value=t}dispose(){this.gone=!0,this.mesh.geometry.dispose(),this.crowd.geometry.dispose(),this.mat.dispose(),this.crowdMat.dispose(),this.texture.dispose()}};function f8(e){let t=new np,n=e.length,r=new Float32Array(n*4),i=new Float32Array(n*4),a=new Float32Array(n*4);return e.forEach((e,t)=>{r.set([e.x,e.y,e.z,e.mode],t*4),i.set([e.w,e.h,e.phase,e.kind],t*4),a.set(e.uv,t*4)}),t.setAttribute(`position`,new nc([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`iPos`,new uu(r,4)),t.setAttribute(`iSize`,new uu(i,4)),t.setAttribute(`iUv`,new uu(a,4)),t.instanceCount=n,t}var p8=`// Spray that needs no CPU: each point derives its whole life from its own seed and the clock.
attribute vec4 aSeed;
uniform float uPx;    // pixels per metre at 1 m
uniform float uMaxPx;
varying float vAlpha;
varying float vWarm;
varying vec2 vRot;

void main() {
  float t = uWave2.z;
  float H = uWave.x;
  vec3 p; float size;
  float life, age;
  #ifdef MIST
    // Offshore wind lifts mist off the crest and carries it back over the wave.
    life = mix(0.9, 1.9, aSeed.w);
    age = fract(t / life + aSeed.x);
    float r = mix(-9.0, 13.0 + uWave.z, pow(aSeed.y, 1.3)) - age * 1.5;
    float c = curlAt(r) * 0.85 + 0.30 * (1.0 - smoothstep(4.0, 16.0, r));
    float y0 = swellHeight(r, 0.0);
    float s = age * life;
    p = vec3(r + uWave.y, y0 + s * (1.5 + 1.5 * aSeed.z) - s * s * 0.75, crestZ(r) + s * mix(2.6, 6.0, aSeed.z) - 0.1);
    size = mix(0.22, 1.25, age) * (0.6 + aSeed.w * 0.7);
    vAlpha = c * (1.0 - age) * smoothstep(0.0, 0.10, age) * 0.15 * smoothstep(0.7, 2.0, H);
    vWarm = 1.0;
  #else
    // Impact burst and rolling whitewater where the lip lands.
    life = mix(0.55, 1.25, aSeed.w);
    age = fract(t / life + aSeed.x);
    float r = 3.0 + uWave.z * 0.6 - 46.0 * aSeed.y * aSeed.y;
    float k = collapseAt(r), c = curlAt(r);
    float wf = faceWidth(r);
    float d = mix(wf * mix(0.75, 1.55, uWave.w), wf * mix(0.0, 1.35, aSeed.z), k);
    float s = age * life;
    float vy = mix(1.4, 3.3, fract(aSeed.w * 7.31)) * sqrt(H) * mix(0.8, 0.45, smoothstep(-8.0, -35.0, r));
    float y0 = max(swellHeight(r, d), -0.1);
    p = vec3(r + uWave.y + s * 1.2, y0 + 0.1 + vy * s - 4.9 * s * s, crestZ(r) - d - (fract(aSeed.z * 5.7) - 0.35) * s * 2.6);
    size = mix(0.28, 0.95, age) * (0.35 + 0.85 * aSeed.w * aSeed.w) * sqrt(H * 0.5);
    vAlpha = max(k, smoothstep(0.86, 1.0, c)) * (1.0 - age * age) * smoothstep(0.0, 0.12, age) * 0.60;
    vAlpha *= smoothstep(-46.0, -20.0, r);
    vWarm = 0.45 + 0.5 * age;
  #endif
  float a = aSeed.x * 6.283 + age * (aSeed.z - 0.5) * 2.0;
  vRot = vec2(cos(a), sin(a));
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float dist = max(-mv.z, 0.01);
  // Puffs that would fill the screen fade instead, which also bounds overdraw.
  vAlpha *= smoothstep(1.2, 4.5, dist) * (1.0 - smoothstep(120.0, 220.0, dist));
  gl_PointSize = min(size * uPx / dist, uMaxPx);
  gl_Position = projectionMatrix * mv;
  if (vAlpha < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; }
}
`,m8=`uniform sampler2D uNoise;
varying float vAlpha;
varying float vWarm;
varying vec2 vRot;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d2 = dot(q, q) * 4.0;
  if (d2 > 1.0) discard;
  vec2 uv = mat2(vRot.x, vRot.y, -vRot.y, vRot.x) * q;
  // Eat into the disc with lace and soft noise so a puff looks like torn water, not a ball.
  float n = texture2D(uNoise, uv * 0.16 + vRot * 0.31).a * 0.75 + texture2D(uNoise, uv * 0.42 + vRot.yx * 0.23).b * 0.55;
  float body = 1.0 - sqrt(d2);
  #ifdef DROPLETS
    float a = body * body * (0.45 + 0.9 * n);
  #else
    float a = smoothstep(0.52, 1.05, body * 1.05 + n * 0.62);
  #endif
  vec3 c = mix(uAmbient * 1.45, uAmbient + SUN_COLOR * 0.9, clamp(vWarm * (0.55 - q.y * 0.9), 0.0, 1.0));
  gl_FragColor = vec4(c, a * vAlpha);
OUTPUT
}
`,h8=`attribute vec4 aData; // size, alpha
uniform float uPx;
varying float vAlpha;
varying float vWarm;
varying vec2 vRot;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  float dist = max(-mv.z, 0.05);
  vAlpha = aData.y * smoothstep(0.25, 1.4, dist);
  vWarm = 0.7;
  vRot = vec2(cos(aData.z), sin(aData.z));
  gl_PointSize = clamp(aData.x * uPx / dist, 1.0, 220.0);
  gl_Position = projectionMatrix * mv;
  if (vAlpha < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; }
}
`,g8=`attribute vec2 aTrail; // across -1..1, alpha
varying vec2 vAcross;
varying vec3 vWorld;
void main() {
  vAcross = aTrail;
  vWorld = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`,_8=`uniform sampler2D uNoise;
uniform float uFlow;
varying vec2 vAcross;
varying vec3 vWorld;
void main() {
  float e = 1.0 - abs(vAcross.x);
  float n = texture2D(uNoise, vec2(vWorld.x * 0.42, (vWorld.z - uFlow) * 0.42)).a;
  // Brighter along the two edges of the wake than down the middle.
  // The noise eats into the border, so the ribbon never shows a straight cut.
  float edge = smoothstep(0.0, 0.40, e - (1.0 - n) * 0.32) * (0.55 + 0.45 * (1.0 - smoothstep(0.35, 0.85, e)));
  float a = vAcross.y * edge * smoothstep(0.70 - 0.70 * vAcross.y, 1.0 - 0.45 * vAcross.y, n + 0.22);
  gl_FragColor = vec4(uAmbient + SUN_COLOR * 0.6, a);
OUTPUT
}
`,v8=56,y8=class{constructor(e,t){n(this,`group`,new uo),n(this,`px`,{value:600}),n(this,`maxPx`,{value:200}),n(this,`flow`,{value:0}),n(this,`disposables`,[]),n(this,`n`,void 0),n(this,`head`,0),n(this,`pos`,void 0),n(this,`data`,void 0),n(this,`vel`,void 0),n(this,`life`,void 0),n(this,`span`,void 0),n(this,`drops`,void 0),n(this,`trail`,void 0),n(this,`tPos`,new Float32Array(336)),n(this,`tData`,new Float32Array(224)),n(this,`tx`,new Float32Array(v8)),n(this,`tz`,new Float32Array(v8)),n(this,`ta`,new Float32Array(v8)),n(this,`tAlpha`,0),n(this,`tw`,new Float32Array(v8)),n(this,`tHead`,0),n(this,`tTimer`,0),n(this,`nrm`,{x:0,y:1,z:0}),this.maxPx.value=e.post===`none`?110:420,this.group.add(this.sprayPoints(e,t,e.puffs,!1)),this.group.add(this.sprayPoints(e,t,e.mist,!0)),this.n=e.particles,this.pos=new Float32Array(this.n*3),this.data=new Float32Array(this.n*4),this.vel=new Float32Array(this.n*3),this.life=new Float32Array(this.n),this.span=new Float32Array(this.n).fill(1);let r=new gc;r.setAttribute(`position`,new Es(this.pos,3).setUsage(_r)),r.setAttribute(`aData`,new Es(this.data,4).setUsage(_r));let i=new fd({vertexShader:h8,fragmentShader:T3(m8),defines:{DROPLETS:1},uniforms:{...b3(t),uPx:this.px,uNoise:t.uNoise},transparent:!0,depthWrite:!1});this.drops=new Su(r,i),this.drops.frustumCulled=!1,this.drops.renderOrder=22,this.group.add(this.drops);let a=new gc;a.setAttribute(`position`,new Es(this.tPos,3).setUsage(_r)),a.setAttribute(`aTrail`,new Es(this.tData,2).setUsage(_r));let o=new Uint16Array(330);for(let e=0;e<55;e++){let t=e*2;o.set([t,t+1,t+2,t+1,t+3,t+2],e*6)}a.setIndex(new Es(o,1));let s=new fd({vertexShader:g8,fragmentShader:T3(_8),uniforms:{...b3(t),uNoise:t.uNoise,uFlow:this.flow},transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});this.trail=new yl(a,s),this.trail.frustumCulled=!1,this.trail.renderOrder=15,this.group.add(this.trail),this.disposables.push(r,i,a,s)}sprayPoints(e,t,n,r){let i=new tv(r?77:33),a=new Float32Array(n*4);for(let e=0;e<a.length;e++)a[e]=i.next();let o=new gc;o.setAttribute(`position`,new Es(new Float32Array(n*3),3)),o.setAttribute(`aSeed`,new Es(a,4));let s={CHOP_N:e.chop};r&&(s.MIST=1);let c=new fd({vertexShader:C3(p8),fragmentShader:T3(m8),defines:s,uniforms:{...t,uPx:this.px,uMaxPx:this.maxPx},transparent:!0,depthWrite:!1}),l=new Su(o,c);return l.frustumCulled=!1,l.renderOrder=r?21:20,this.disposables.push(o,c),l}setPixelScale(e,t){this.px.value=e/(2*Math.tan(t*Math.PI/360))}emit(e,t,n,r,i,a,o,s,c){let l=this.head;this.head=(l+1)%this.n,this.pos[l*3]=e,this.pos[l*3+1]=t,this.pos[l*3+2]=n,this.vel[l*3]=r,this.vel[l*3+1]=i,this.vel[l*3+2]=a,this.life[l]=c,this.span[l]=c,this.data[l*4]=o,this.data[l*4+1]=s,this.data[l*4+2]=l*2.4,this.data[l*4+3]=s}splash(e,t,n,r){let i=Math.min(this.n,Math.round(70*r));for(let a=0;a<i;a++){let i=a*2.399,o=.4+a*37%100/55,s=a*53%100/90;this.emit(e+Math.cos(i)*s,t+.1,n+Math.sin(i)*s,Math.cos(i)*o*1.5*r+1,(2.4-o)*2.3*r,Math.sin(i)*o*1.5*r,.14+a*29%50/160,.6,.6+s*.6)}}clearTrail(){this.ta.fill(0),this.tAlpha=0,this.life.fill(0);for(let e=0;e<this.n;e++)this.data[e*4+1]=0}update(e,t,n,r,i,a,o){this.flow.value=t.flow;for(let t=0;t<this.n;t++){if(this.life[t]<=0)continue;let n=t*3;this.life[t]-=e,this.vel[n+1]-=9.8*e,this.vel[n+2]+=(r*.25-this.vel[n+2]*.6)*e,this.pos[n]+=this.vel[n]*e,this.pos[n+1]+=this.vel[n+1]*e,this.pos[n+2]+=this.vel[n+2]*e;let i=Math.max(0,this.life[t]/this.span[t]);this.data[t*4]*=1+e*1.6,this.data[t*4+1]=this.data[t*4+3]*i}this.drops.geometry.attributes.position.needsUpdate=!0,this.drops.geometry.attributes.aData.needsUpdate=!0,this.tTimer+=e,this.tTimer>.045&&(this.tTimer=0,this.tHead=(this.tHead+1)%v8);let s=this.tHead;this.tAlpha+=(o-this.tAlpha)*Math.min(1,e*9),this.tx[s]=i,this.tz[s]=a,this.ta[s]=this.tAlpha,this.tw[s]=.1;for(let i=0;i<v8;i++){let a=(s-i+112)%v8;i>0&&(this.ta[a]*=Math.exp(-e*1.25),this.tw[a]+=e*.42,this.tz[a]+=r*.34*e);let o=i===0?(s-1+v8)%v8:(a+1)%v8,c=this.tx[o]-this.tx[a],l=this.tz[o]-this.tz[a];i===0&&(c=-c,l=-l);let u=Math.hypot(c,l)||1;c/=u,l/=u;let d=u>3||i>0&&this.ta[a]<.01;for(let e=0;e<2;e++){let r=e===0?-1:1,o=(i*2+e)*3,s=this.tx[a]-l*r*this.tw[a],u=this.tz[a]+c*r*this.tw[a];gy(s,u,t,this.nrm);let f=my(s,u,n,t);this.tPos[o]=s+this.nrm.x*.05,this.tPos[o+1]=f+this.nrm.y*.05,this.tPos[o+2]=u+this.nrm.z*.05,this.tData[(i*2+e)*2]=r,this.tData[(i*2+e)*2+1]=d||i===55?0:this.ta[a]}}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.geometry.attributes.aTrail.needsUpdate=!0}dispose(){for(let e of this.disposables)e.dispose()}};function b8(e,t){let n=new tv(90210),r=e*e,i=new Float32Array(r),a=new Float32Array(r),o=new Float32Array(r),s=new Float32Array(r),c=(t,r,i)=>{let a=new Float32Array(r*r);for(let e=0;e<a.length;e++)a[e]=n.next();let o=r/e,s=Math.floor(n.next()*e),c=Math.floor(n.next()*e);for(let n=0;n<e;n++){let l=(n+c)%e*o,u=Math.floor(l),d=l-u,f=d*d*(3-2*d),p=u%r*r,m=(u+1)%r*r;for(let c=0;c<e;c++){let l=(c+s)%e*o,u=Math.floor(l),d=l-u,h=d*d*(3-2*d),g=u%r,_=(u+1)%r,v=a[p+g]+(a[p+_]-a[p+g])*h,y=a[m+g]+(a[m+_]-a[m+g])*h;t[n*e+c]+=(v+(y-v)*f-.5)*i}}},l=Math.PI*2,u=new Float32Array(e*2),d=[0,0];for(let t=0;t<72;t++){let r=3*(e/9/3)**((t+.5)/72)**.85,s=Math.PI/2+(n.next()+n.next()-1)*1.75,c=Math.round(Math.cos(s)*r),d=Math.round(Math.sin(s)*r),f=Math.hypot(c,d);if(f===0)continue;let p=f**-1.22*(.6+.8*n.next()),m=n.next()*l;for(let t=0;t<e;t++){let n=c*t*l/e+m;u[t*2]=Math.sin(n),u[t*2+1]=Math.cos(n)}for(let t=0;t<e;t++){let n=d*t*l/e,r=Math.sin(n),s=Math.cos(n),f=t*e;for(let t=0;t<e;t++){let e=u[t*2],n=u[t*2+1],l=(n*s-e*r)*p;i[f+t]+=(e*s+n*r)*p,a[f+t]+=l*c,o[f+t]+=l*d}}}for(let e=0;e<r;e++)d[0]+=a[e]**2,d[1]+=o[e]**2;for(let[e,t]of[[4,1],[9,.55],[18,.3],[37,.16],[71,.08]])c(s,e,t);let f=new Float32Array(r),p=(t,r)=>{let a=new Float32Array(t*t),o=new Float32Array(t*t);for(let e=0;e<a.length;e++)a[e]=n.next(),o[e]=n.next();for(let n=0;n<e;n++)for(let c=0;c<e;c++){let l=n*e+c,u=c/e*t+s[l]*1.1,d=n/e*t+i[l]*.7,p=Math.floor(u),m=Math.floor(d),h=9,g=9;for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=p+n,i=m+e,s=(i%t+t)%t*t+(r%t+t)%t,c=r+a[s]-u,l=i+o[s]-d,f=c*c+l*l;f<h?(g=h,h=f):f<g&&(g=f)}let _=1-Math.min(1,(Math.sqrt(g)-Math.sqrt(h))*2.3);f[l]+=_*_*r}};p(9,.5),p(21,.33),p(43,.17);let m=new Uint8Array(r*4),h=1/0,g=-1/0;for(let e=0;e<r;e++){let t=s[e];t<h&&(h=t),t>g&&(g=t)}let _=.17/Math.sqrt((d[0]+d[1])/(2*r)),v=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n;m[r*4]=v(.5+a[r]*_),m[r*4+1]=v(.5+o[r]*_),m[r*4+2]=v((s[r]-h)/(g-h)),m[r*4+3]=v(Math.min(1,f[r]*1.15))}let y=new ou(m,e,e,ft);return y.wrapS=y.wrapT=ye,y.minFilter=Ee,y.magFilter=Te,y.generateMipmaps=!0,y.anisotropy=t,y.needsUpdate=!0,y}var x8=`// Radial grid that follows the camera. It dips under the hero wave mesh, which draws that strip instead.
uniform vec2 uCenter;
varying vec3 vWorld;
varying vec2 vRest;
varying vec2 vFlowUv;
varying vec3 vN;
varying vec4 vWave; // foam, height 0..1, tube, streaks

void main() {
  float rad = length(position.xz);
  vec2 q = position.xz + uCenter;
  float fade = 1.0 - smoothstep(150.0, 420.0, rad);
  vec3 o = chopDisp(q) * fade;
  float r = q.x - uWave.y;
  float d = crestZ(r) - q.y;
  float inside = min(min(r + 74.0, 196.0 - r), min(d + 26.0, 24.0 - d));
  float margin = 1.0 + rad * 0.13;
  float sink = inside > 0.0 ? 0.05 + 6.0 * smoothstep(margin, margin + 2.0, inside) : 0.0;
  vec3 p = vec3(q.x + o.x, o.y - sink, q.y + o.z);
  vWorld = p;
  vRest = q;
  vFlowUv = vec2(q.x, q.y - uWave2.y);
  #ifdef PIXEL_CHOP
    vN = vec3(0.0, 1.0, 0.0);
  #else
    vec2 g = chopSlope(q) * fade;
    vN = normalize(vec3(-g.x, 1.0, -g.y));
  #endif
  // Lace left behind on the water where the wave has already broken.
  float residue = (1.0 - smoothstep(-10.0, 0.0, r)) * smoothstep(-90.0, -60.0, r) * smoothstep(-46.0, -14.0, -max(-d, 0.0)) * step(d, 0.0);
  vWave = vec4(residue * 0.42, 0.0, 0.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;function S8(e,t){let n=new Float32Array((e*t+1)*3),r=new Uint32Array(t*3+(e-1)*t*6),i=.6;for(let r=0;r<e;r++){let a=r/(e-1),o=i*(7e3/i)**(a*(.72+.28*a));for(let e=0;e<t;e++){let i=(e+r%2*.5)/t*Math.PI*2,a=(1+r*t+e)*3;n[a]=Math.cos(i)*o,n[a+2]=Math.sin(i)*o}}let a=0;for(let e=0;e<t;e++)r[a++]=0,r[a++]=1+(e+1)%t,r[a++]=1+e;for(let n=0;n<e-1;n++)for(let e=0;e<t;e++){let i=1+n*t+e,o=1+n*t+(e+1)%t,s=i+t,c=o+t;n%2==0?(r[a++]=i,r[a++]=o,r[a++]=s,r[a++]=o,r[a++]=c,r[a++]=s):(r[a++]=i,r[a++]=c,r[a++]=s,r[a++]=i,r[a++]=o,r[a++]=c)}let o=new gc;return o.setAttribute(`position`,new Es(n,3)),o.setIndex(new Es(r,1)),o}var C8=class{constructor(e,t){n(this,`mesh`,void 0),n(this,`mat`,void 0),n(this,`center`,{value:new B}),this.mat=new fd({vertexShader:C3(x8),fragmentShader:E3(c3),defines:S3(e),uniforms:{...t,uCenter:this.center}}),this.mesh=new yl(S8(e.oceanRings,e.oceanSpokes),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}update(e){this.center.value.set(e.x,e.z)}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}},w8=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,T8=`
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx;
void main() {
  vec3 c = vec3(0.0);
  c += min(texture2D(uTex, vUv + uPx * vec2(-1, -1)).rgb, vec3(12.0));
  c += min(texture2D(uTex, vUv + uPx * vec2( 1, -1)).rgb, vec3(12.0));
  c += min(texture2D(uTex, vUv + uPx * vec2(-1,  1)).rgb, vec3(12.0));
  c += min(texture2D(uTex, vUv + uPx * vec2( 1,  1)).rgb, vec3(12.0));
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(1.3, 4.0, l), 1.0);
}`,E8=`
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx;
void main() {
  vec3 c = texture2D(uTex, vUv).rgb * 0.227;
  c += (texture2D(uTex, vUv + uPx * 1.385).rgb + texture2D(uTex, vUv - uPx * 1.385).rgb) * 0.316;
  c += (texture2D(uTex, vUv + uPx * 3.231).rgb + texture2D(uTex, vUv - uPx * 3.231).rgb) * 0.0703;
  gl_FragColor = vec4(c, 1.0);
}`,ex=`
varying vec2 vUv; uniform sampler2D uTex; uniform sampler2D uBloom; uniform vec2 uPx; uniform float uVignette;
vec3 tap(vec2 uv) {
  vec3 c = texture2D(uTex, uv).rgb;
  #ifdef BLOOM
    c += texture2D(uBloom, uv).rgb * 0.15;
  #endif
  return linearToOutputTexel(vec4(ACESFilmicToneMapping(min(c, vec3(40.0))), 1.0)).rgb;
}
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec3 m = tap(vUv);
  float lM = luma(m);
  float lNW = luma(tap(vUv + vec2(-1, -1) * uPx)), lNE = luma(tap(vUv + vec2(1, -1) * uPx));
  float lSW = luma(tap(vUv + vec2(-1, 1) * uPx)), lSE = luma(tap(vUv + vec2(1, 1) * uPx));
  float lo = min(lM, min(min(lNW, lNE), min(lSW, lSE))), hi = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec3 col = m;
  if (hi - lo > max(0.045, hi * 0.11)) {
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
    dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8.0, 8.0) * uPx;
    vec3 a = 0.5 * (tap(vUv + dir * (1.0 / 3.0 - 0.5)) + tap(vUv + dir * (2.0 / 3.0 - 0.5)));
    vec3 b = a * 0.5 + 0.25 * (tap(vUv - dir * 0.5) + tap(vUv + dir * 0.5));
    float lB = luma(b);
    col = (lB < lo || lB > hi) ? a : b;
  }
  vec2 q = vUv - 0.5;
  col *= 1.0 - uVignette * smoothstep(0.12, 0.62, dot(q, q) * 1.35);
  gl_FragColor = vec4(col, 1.0);
}`,tx=class{constructor(e){n(this,`scene`,void 0),n(this,`b1`,null),n(this,`b2`,null),n(this,`quad`,void 0),n(this,`quadScene`,new yo),n(this,`cam`,new Ef(-1,1,1,-1,0,1)),n(this,`mBright`,void 0),n(this,`mBlur`,void 0),n(this,`mFinal`,void 0),n(this,`vignette`,{value:.18});let t=e.post===`bloom`,r={type:ot,minFilter:Te,magFilter:Te,depthBuffer:!1};this.scene=new ia(4,4,{...r,depthBuffer:!0}),t&&(this.b1=new ia(4,4,r),this.b2=new ia(4,4,r));let i=(e,t={},n={})=>new fd({vertexShader:w8,fragmentShader:e,depthTest:!1,depthWrite:!1,defines:n,toneMapped:!1,uniforms:{uTex:{value:null},uPx:{value:new B},...t}});this.mBright=i(T8),this.mBlur=i(E8),this.mFinal=i(`#include <tonemapping_pars_fragment>
`+ex,{uBloom:{value:this.b1?.texture??null},uVignette:this.vignette,toneMappingExposure:{value:1}},t?{BLOOM:1}:{}),this.quad=new yl(new nd(2,2),this.mFinal),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(e,t){this.scene.setSize(e,t),this.b1?.setSize(Math.max(1,e>>2),Math.max(1,t>>2)),this.b2?.setSize(Math.max(1,e>>2),Math.max(1,t>>2))}get textureBytes(){let e=this.scene.width*this.scene.height*12;return this.b1&&(e+=this.b1.width*this.b1.height*16),e}pass(e,t,n,r,i,a){t.uniforms.uTex.value=n.texture,t.uniforms.uPx.value.set(i/n.width,a/n.height),this.quad.material=t,e.setRenderTarget(r),e.render(this.quadScene,this.cam)}render(e,t,n){if(e.setRenderTarget(this.scene),e.render(t,n),this.b1&&this.b2){this.pass(e,this.mBright,this.scene,this.b1,1,1);for(let t of[1,2.2])this.pass(e,this.mBlur,this.b1,this.b2,t,0),this.pass(e,this.mBlur,this.b2,this.b1,0,t)}this.pass(e,this.mFinal,this.scene,null,1,1)}dispose(){this.scene.dispose(),this.b1?.dispose(),this.b2?.dispose(),this.mBright.dispose(),this.mBlur.dispose(),this.mFinal.dispose(),this.quad.geometry.dispose()}},nx=`varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`,rx=`varying vec3 vDir;
uniform sampler2D uNoise;
uniform float uTime;
uniform vec3 uCloud[2]; // lit, shaded
uniform vec2 uNight;    // stars, northern lights

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }

void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyBase(d);
  float s = max(dot(d, uSun), 0.0);
  if (uNight.x > 0.01 && d.y > 0.02) {
    vec2 g = vec2(atan(d.z, d.x), asin(d.y)) * 38.0, cell = floor(g);
    float r = hash(cell);
    c += vec3(0.9, 0.95, 1.2) * step(0.93, r) * smoothstep(0.13, 0.0, length(fract(g) - 0.5)) * (0.6 + 0.4 * sin(uTime * 2.0 + r * 900.0)) * uNight.x * smoothstep(0.02, 0.2, d.y);
  }
  if (uNight.y > 0.01 && d.y > 0.02) {
    // Curtains of light: a slow wavy band with rays standing up out of it.
    float a = atan(d.z, d.x), wave = texture2D(uNoise, vec2(a * 0.16 + uTime * 0.004, 0.2 + uTime * 0.002)).b;
    float foot = 0.10 + (wave - 0.5) * 0.26, up = d.y - foot;
    float rays = 0.45 + 1.1 * texture2D(uNoise, vec2(a * 0.9 + uTime * 0.01, 0.6)).b;
    float band = smoothstep(0.0, 0.03, up) * exp(-max(up, 0.0) * 6.5) * rays;
    c += mix(vec3(0.05, 0.95, 0.55), vec3(0.62, 0.16, 0.95), smoothstep(0.02, 0.28, up)) * band * 0.62 * uNight.y;
  }
  if (d.y > 0.004) {
    // Two decks: long streaks near the horizon and thin high cloud.
    vec2 p = d.xz / (d.y + 0.11);
    vec2 w = vec2(uTime * 0.0012, uTime * 0.0004);
    float n = texture2D(uNoise, p * vec2(0.045, 0.10) + w).b * 0.56
            + texture2D(uNoise, p * vec2(0.11, 0.27) - w * 1.7).b * 0.29;
    #if CLOUD_OCTAVES > 2
      n += texture2D(uNoise, p * vec2(0.31, 0.62) + w * 2.3).b * 0.15;
    #else
      n += 0.075;
    #endif
    float cover = smoothstep(0.55, 0.76, n) * smoothstep(0.004, 0.07, d.y) * (1.0 - smoothstep(0.35, 0.95, d.y) * 0.7);
    float thin = 1.0 - smoothstep(0.52, 0.86, n);
    vec3 lit = mix(uCloud[1], uCloud[0], 0.25 + 0.75 * pow(s, 3.0));
    lit += SUN_COLOR * thin * pow(s, 14.0) * 1.7;
    c = mix(c, lit, cover * 0.62);
  }
  #ifdef SUN_DISC
    c += (SUN_COLOR + 0.12) * smoothstep(0.99974, 0.99986, s) * 5.0;
  #endif
  gl_FragColor = vec4(c, 1.0);
OUTPUT
}
`,ix=class{constructor(e,t){n(this,`mesh`,void 0),n(this,`mat`,void 0),n(this,`cube`,null),n(this,`bake`,null),n(this,`time`,{value:0}),this.mat=this.makeMaterial(e,t,!0),this.mesh=new yl(new rd(1,32,20),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}makeMaterial(e,t,n){let r={CLOUD_OCTAVES:e.cloudOctaves};return n&&(r.SUN_DISC=1),new fd({vertexShader:nx,fragmentShader:T3(rx),defines:r,uniforms:{...b3(t),uCloud:t.uCloud,uNight:t.uNight,uNoise:t.uNoise,uTime:this.time},side:1,depthWrite:!1,depthFunc:3})}bakeEnvironment(e,t,n){if(t.envCube!==0){if(!this.bake){this.cube=new xp(t.envCube,{type:ot,generateMipmaps:!0,minFilter:Ee});let e=new yo,r=this.makeMaterial(t,n,!1),i=new yl(this.mesh.geometry,r);i.frustumCulled=!1,e.add(i),this.bake={scene:e,mat:r,cam:new ap(.1,10,this.cube)},n.uEnv.value=this.cube.texture}this.bake.cam.update(e,this.bake.scene)}}get textureBytes(){return this.cube?this.cube.width*this.cube.height*6*8*1.34:0}update(e){this.time.value=e}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.bake?.mat.dispose(),this.cube?.dispose()}},ax=new W(1316893),ox=new W(0xf2503c),sx=new W(0xa9714e),cx=new W(2759698),lx=class{constructor(e){n(this,`pos`,[]),n(this,`nrm`,[]),n(this,`col`,[]),n(this,`si`,[]),n(this,`sw`,[]),n(this,`idx`,[]),n(this,`sides`,void 0),this.sides=e}limb(e,t,n,r){let i=this.pos.length/3,a=this.sides;for(let i=0;i<t.length;i++){let s=t[i],l=t[Math.max(0,i-1)],u=t[Math.min(t.length-1,i+1)],d=(l.rx+l.rz-(u.rx+u.rz))/2/Math.max(.001,u.y-l.y);for(let t=0;t<a;t++){let i=t/a*Math.PI*2,l=Math.cos(i),u=Math.sin(i);this.pos.push(l*s.rx,s.y,u*s.rz+(s.z??0));let f=new V(l/Math.max(s.rx,.001),0,u/Math.max(s.rz,.001)).normalize();f.y=o(d,-4,4),f.normalize(),this.nrm.push(f.x,f.y,f.z),this.col.push(n.r,n.g,n.b);let p=r?c(r.from,r.to,s.y):0;this.si.push(e,r?r.bone:0,0,0),this.sw.push(1-p,p,0,0)}}for(let e=0;e<t.length-1;e++)for(let t=0;t<a;t++){let n=i+e*a+t,r=i+e*a+(t+1)%a;this.idx.push(n,n+a,r,r,n+a,r+a)}}capsule(e,t,n,r,i,a,o=1,c=0){let l=[];for(let e=0;e<=3;e++){let n=e/3*Math.PI/2,i=r*Math.sin(n)+.001;l.push({y:t-r*Math.cos(n),rx:i,rz:i*o})}for(let e of[.3,.65]){let a=s(r,i,e)*(1+c*Math.sin(e*Math.PI));l.push({y:s(t,n,e),rx:a,rz:a*o})}for(let e=3;e>=0;e--){let t=e/3*Math.PI/2,r=i*Math.sin(t)+.001;l.push({y:n+i*Math.cos(t),rx:r,rz:r*o})}this.limb(e,l,a)}build(){let e=new gc;return e.setAttribute(`position`,new nc(this.pos,3)),e.setAttribute(`normal`,new nc(this.nrm,3)),e.setAttribute(`color`,new nc(this.col,3)),e.setAttribute(`skinIndex`,new ec(this.si,4)),e.setAttribute(`skinWeight`,new nc(this.sw,4)),e.setIndex(this.idx),e}},ux={torso:.27,chest:.27,neck:.1,arm:.28,fore:.25,thigh:.43,shin:.42,foot:.2};function dx(e){let t=new lx(e);t.limb(0,[{y:-.15,rx:.02,rz:.02},{y:-.13,rx:.1,rz:.08},{y:-.06,rx:.155,rz:.118},{y:.02,rx:.16,rz:.118,z:-.008},{y:.11,rx:.138,rz:.1},{y:.2,rx:.134,rz:.098},{y:.27,rx:.15,rz:.108},{y:.36,rx:.172,rz:.12,z:.006},{y:.45,rx:.178,rz:.115,z:.004},{y:.51,rx:.145,rz:.088},{y:.555,rx:.075,rz:.06},{y:.575,rx:.02,rz:.02}],ox,{bone:1,from:.14,to:.34,offset:0}),t.capsule(2,0,.09,.056,.052,sx),t.limb(3,[{y:-.035,rx:.02,rz:.03,z:.02},{y:-.02,rx:.052,rz:.062,z:.022},{y:.03,rx:.068,rz:.085,z:.012},{y:.08,rx:.074,rz:.093,z:.004}],sx),t.limb(3,[{y:.03,rx:.074,rz:.075,z:-.026},{y:.085,rx:.083,rz:.099,z:-.008},{y:.14,rx:.08,rz:.097,z:-.008},{y:.185,rx:.056,rz:.07,z:-.01},{y:.203,rx:.02,rz:.03,z:-.012}],cx);for(let e of[0,1])t.capsule(4+e,0,ux.arm,.064,.044,ox,1,.08),t.capsule(6+e,0,ux.fore,.044,.031,sx,1,.12),t.capsule(8+e,.03,.12,.034,.024,sx,.55),t.capsule(10+e,0,ux.thigh,.094,.057,ax,1,.08),t.capsule(12+e,0,ux.shin,.056,.038,sx,1,.22),t.capsule(14+e,-.02,ux.foot-.04,.042,.034,sx,.75);return t.build()}function fx(e,t){let n=[],r=[],i=[],a=new W(0xe9e3d4),c=new W(0xb4442a),l=new W(2106408);for(let l of[1,-1]){let u=n.length/3;for(let i=0;i<=e;i++){let u=i/e,d=(u-.5)*1.86,f=o((1-u)/.62,0,1)**.62,p=s(.52,1,o(u/.42,0,1)**.7),m=.245*Math.min(f,1)*p,h=.13*o((u-.52)/.48,0,1)**2.4+.035*o((.35-u)/.35,0,1)**2,g=.031*(.35+.65*Math.sin(Math.PI*o(u*.92+.06,0,1)));for(let e=0;e<=t;e++){let i=e/t*2-1,o=Math.sqrt(Math.max(0,1-Math.abs(i)**3.2));n.push(d,h+l*g*o*(l>0?1:.9),i*m);let s=l>0&&Math.abs(i+.32)<.13&&u>.05?c:a;r.push(s.r,s.g,s.b)}}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=u+n*(t+1)+e,a=r+t+1;l>0?i.push(r,r+1,a,a,r+1,a+1):i.push(r,a,r+1,a,a+1,r+1)}}for(let[e,t]of[[-.62,.13],[-.62,-.13],[-.78,0]])for(let a of[.004,-.004]){let o=n.length/3;n.push(e+.07,-.01,t+a,e-.05,-.01,t+a,e-.09,-.13,t+a,e-.045,-.12,t+a);for(let e=0;e<4;e++)r.push(l.r,l.g,l.b);a>0?i.push(o,o+1,o+2,o,o+2,o+3):i.push(o,o+2,o+1,o,o+3,o+2)}let u=new gc;return u.setAttribute(`position`,new nc(n,3)),u.setAttribute(`color`,new nc(r,3)),u.setIndex(i),u.computeVertexNormals(),u}function px(){let e=new tl({color:202267,transparent:!0,opacity:.72,depthWrite:!1,depthFunc:6});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 nearer = projectionMatrix * vec4(mvPosition.xyz * (1.0 - 0.9 / max(length(mvPosition.xyz), 1.8)), 1.0);
      gl_Position.z = nearer.z / nearer.w * gl_Position.w;`)},e}var mx=new V(0,1,0),hx=(e=0,t=0,n=0)=>new V(e,t,n),gx=()=>({pelvis:hx(),spine:hx(0,1,0),face:hx(0,0,1),look:hx(1,0,0),hands:[hx(),hx()],feet:[hx(),hx()],knee:hx()}),_x=class{constructor(e){n(this,`group`,new uo),n(this,`board`,void 0),n(this,`body`,void 0),n(this,`bodyRoot`,new uo),n(this,`bones`,[]),n(this,`mats`,[]),n(this,`lights`,[]),n(this,`stand`,gx()),n(this,`prone`,gx()),n(this,`pose`,gx()),n(this,`proneMix`,1),n(this,`lean`,0),n(this,`squash`,0),n(this,`a`,hx()),n(this,`b`,hx()),n(this,`c`,hx()),n(this,`d`,hx()),n(this,`e`,hx()),n(this,`f`,hx()),n(this,`x`,hx()),n(this,`y`,hx()),n(this,`z`,hx()),n(this,`m`,new sa),n(this,`up`,hx(0,1,0)),n(this,`fwd`,hx(1,0,0)),n(this,`q`,new pi),n(this,`q2`,new pi),n(this,`hinge`,hx()),n(this,`right`,hx()),n(this,`top`,hx()),n(this,`head`,hx());let t=t=>e.pbr?new md({vertexColors:!0,roughness:t,metalness:0}):new hd({vertexColors:!0}),r=t(.28),i=t(.52);this.mats.push(r,i);let a=e.pbr;this.board=new yl(fx(a?36:18,a?12:6),r),this.body=new iu(dx(a?14:8),i);for(let e=0;e<16;e++){let e=new au;e.matrixAutoUpdate=!1,this.bones.push(e),this.bodyRoot.add(e)}this.body.bind(new lu(this.bones,this.bones.map(()=>new sa)),new sa),this.body.frustumCulled=!1,this.board.frustumCulled=!1;let o=px();this.mats.push(o);let s=new iu(this.body.geometry,o),c=new yl(this.board.geometry,o);s.bind(this.body.skeleton,new sa);for(let e of[s,c])e.frustumCulled=!1,e.renderOrder=12;this.board.add(c),this.bodyRoot.add(this.body,s),this.group.add(this.board,this.bodyRoot);let l=new tp(new W(1,.82,.6),4.2);l.position.copy(_3).multiplyScalar(50);let u=new pf(new W(.62,.7,.85),new W(.1,.26,.27),2.6),d=new tp(new W(1,.86,.74),.9);d.position.set(-20,16,-26),this.lights.push(l,u,d)}setLight(e){let[t,n,r]=this.lights;t.color.setRGB(e.propSun[0]*.7,e.propSun[1]*.7,e.propSun[2]*.7).addScalar(.06),n.color.setRGB(e.propAmbient[0]*1.3+.1,e.propAmbient[1]*1.3+.13,e.propAmbient[2]*1.3+.13),n.groundColor.setRGB(e.teal[0]+.09,e.teal[1]*.7+.08,e.teal[2]*.7+.08),r.color.setRGB(1,.86,.8),r.intensity=e.night>.9?1.7:.9}addLights(e){for(let t of this.lights)e.add(t)}standing(e,t,n,r){let i=this.stand,a=o(e.crouch,0,1),c=Math.sin(t*2.1)*.008,l=s(.83,.47,a)-this.squash*.07+c;i.pelvis.set(s(-.06,-.12,a),l,s(-.03,-.1,a)),i.spine.set(s(.14,.42,a),1,s(.22,.66,a)).normalize(),i.face.set(.42,0,1).normalize(),i.look.set(1,-.05,s(.25,.1,a)).normalize(),i.feet[0].set(.36,.075,-.02),i.feet[1].set(-.44,.075,0);let u=Math.sin(t*1.7)*.03,d=this.lean;return i.hands[0].set(.66,l+.3-a*.02-d*.12+u,.16+d*.1),i.hands[1].set(-.62,l+.42+d*.16-u,-.18-d*.12),n>0&&(i.hands[0].lerp(this.a.set(.62,.46,.22),n),i.hands[1].lerp(this.a.set(-.34,.4,.4),n)),r>0&&i.hands[1].lerp(this.a.set(-.05,.08,.26),r),i.knee.set(.45,0,1),i}lying(e,t){let n=this.prone;n.pelvis.set(-.3,.15,0),n.spine.set(1,.26,0).normalize(),n.face.set(0,-1,0),n.look.set(1,.18,0).normalize(),n.feet[0].set(-1.13,.13,.1),n.feet[1].set(-1.13,.13,-.1);let r=e*s(2.2,6.4,t);for(let e of[0,1]){let t=r+e*Math.PI,i=e===0?-1:1;n.hands[e].set(.42+Math.cos(t)*.42,.1+Math.max(-.22,Math.sin(t)*.26),i*(.34+.05*Math.sin(t)))}return n.knee.set(0,-1,0),n}setBone(e,t,n,r){this.y.subVectors(n,t).normalize(),this.x.crossVectors(this.y,r),this.x.lengthSq()<1e-5&&this.x.set(1,0,0),this.x.normalize(),this.z.crossVectors(this.x,this.y),this.bones[e].matrix.makeBasis(this.x,this.y,this.z).setPosition(t)}ik(e,t,n,r,i,a){this.hinge.subVectors(t,e);let o=this.hinge.length(),s=(r+i)*.995;o>s&&(t.copy(e).addScaledVector(this.hinge,s/o),o=s),this.hinge.normalize();let c=(r*r-i*i+o*o)/(2*o),l=Math.sqrt(Math.max(0,r*r-c*c));this.f.copy(n).addScaledVector(this.hinge,-n.dot(this.hinge)).normalize(),a.copy(e).addScaledVector(this.hinge,c).addScaledVector(this.f,l)}solve(e){let{a:t,b:n,c:r,d:i,e:a}=this;t.copy(e.pelvis),n.copy(e.pelvis).addScaledVector(e.spine,ux.torso),this.setBone(0,t,n,e.face),this.setBone(1,t,n,r.copy(e.face).lerp(e.look,.25).normalize());let o=this.right.setFromMatrixColumn(this.bones[1].matrix,0),s=this.top.copy(e.pelvis).addScaledVector(e.spine,ux.torso+ux.chest);this.setBone(2,s,i.copy(s).addScaledVector(e.spine,ux.neck).addScaledVector(e.look,.02),e.look),this.setBone(3,i,a.copy(i).addScaledVector(this.a.set(0,1,0),.2).addScaledVector(e.look,.02),e.look),this.head.copy(i);for(let c of[0,1]){let l=c===0?1:-1;t.copy(s).addScaledVector(e.spine,-.045).addScaledVector(o,l*.175),a.copy(e.hands[c]),this.ik(t,a,n.set(0,-1,-.25),ux.arm,ux.fore,r),this.setBone(4+c,t,r,e.face),this.setBone(6+c,r,a,e.face),i.subVectors(a,r).normalize(),this.setBone(8+c,a,n.copy(a).add(i),e.face),t.copy(e.pelvis).addScaledVector(e.spine,-.05).addScaledVector(o,l*.09),a.copy(e.feet[c]),n.copy(e.knee),n.x+=l*.45,this.ik(t,a,n,ux.thigh,ux.shin,r),this.setBone(10+c,t,r,e.face),this.setBone(12+c,r,a,e.face),this.proneMix<.5?(t.copy(a),t.y-=.02,t.z-=.05,n.copy(t),n.z+=1,n.x+=c===0?.35:.1,this.setBone(14+c,t,n,mx)):(n.copy(a),--n.x,n.y-=.2,this.setBone(14+c,a,n,this.up))}}snap(e){this.proneMix=+!!e,this.lean=this.squash=0}update(e,t,n,r,i,a){let s=t===`PADDLE`;this.proneMix=o(this.proneMix+(s?1:-1)*i*(t===`TAKEOFF`||s?2.6:8),0,1),this.lean+=(e.rail-this.lean)*(1-Math.exp(-9*i)),this.squash+=(e.pumpFx-this.squash)*(1-Math.exp(-16*i));let l=c(0,1,this.proneMix),u=t===`WIPEOUT`,d=t===`AIR`,f=+(t===`BARREL`),p=this.standing(e,r,f,+!!e.grab),m=this.lying(r,o((e.speed-.6)/1.6,0,1)),h=this.pose;h.pelvis.lerpVectors(p.pelvis,m.pelvis,l),h.pelvis.y+=Math.sin(l*Math.PI)*.16,h.spine.lerpVectors(p.spine,m.spine,l).normalize(),h.face.lerpVectors(p.face,m.face,l).normalize(),h.look.lerpVectors(p.look,m.look,l).normalize(),h.knee.lerpVectors(p.knee,m.knee,l);for(let e of[0,1])h.hands[e].lerpVectors(p.hands[e],m.hands[e],l),h.feet[e].lerpVectors(p.feet[e],m.feet[e],l);if(u){let t=e.poseTime*9;h.pelvis.set(-.1,.55,.2),h.hands[0].set(.45+Math.sin(t)*.2,1.05+Math.cos(t)*.25,.4),h.hands[1].set(-.55,.95+Math.sin(t*1.1)*.3,.1),h.feet[0].set(.4,0+Math.sin(t*.8)*.15,.35),h.feet[1].set(-.5,.12+Math.cos(t*.9)*.15,.1)}this.up.set(n.x,n.y,n.z),d||u?this.up.set(0,1,-.25):this.up.y+=.1,this.up.normalize();let g=d||u?e.airYaw:e.heading-(s?0:.1);this.fwd.set(Math.cos(g),0,Math.sin(g)),this.fwd.addScaledVector(this.up,-this.fwd.dot(this.up)).normalize(),this.z.crossVectors(this.fwd,this.up).normalize(),this.m.makeBasis(this.fwd,this.up,this.z),this.q.setFromRotationMatrix(this.m);let _=d||u?e.airRoll:this.lean*.52;this.q.multiply(this.q2.setFromAxisAngle(this.a.set(1,0,0),_));let v=d?o(e.vy*.07,-.35,.45):s?.05:.03+e.pumpFx*.05;this.q.multiply(this.q2.setFromAxisAngle(this.a.set(0,0,1),v)),this.group.quaternion.copy(this.q),this.group.position.set(e.x,e.y,e.z).addScaledVector(this.up,u?.1:.07),this.bodyRoot.rotation.set(d||u?0:this.lean*.24,0,0);let y=Math.atan2(-this.up.z,this.up.y);d||u||s||(this.bodyRoot.rotation.x+=y*.4*(1-l)),u?(this.board.position.set(.3,-.25*Math.min(1,e.poseTime*2),-.9*Math.min(1,e.poseTime*1.6)),this.board.rotation.set(e.poseTime*(a?.6:2.6),.6*e.poseTime,0)):(this.board.position.set(0,0,0),this.board.rotation.set(0,0,0)),this.solve(h),this.group.updateMatrixWorld(!0),this.head.applyMatrix4(this.bodyRoot.matrixWorld)}dispose(){this.board.geometry.dispose(),this.body.geometry.dispose(),this.body.skeleton.dispose();for(let e of this.mats)e.dispose();for(let e of this.lights)e.dispose()}},vx={AIR:3.2,"BARREL EXIT":3.6,BARREL:2,"CLEAN LIP":1.8,"LATE DROP":1.6,SNAP:1,CUTBACK:1,"FLOW FULL":1.4,"CLOSE CALL":1.2,"DROP IN":1.4},yx=class{constructor(e,t,r,i=0,a=1){n(this,`tier`,void 0),n(this,`cfg`,void 0),n(this,`camera`,new Tf(55,1,.12,9e3)),n(this,`rig`,void 0),n(this,`scene`,new yo),n(this,`noise`,void 0),n(this,`u`,void 0),n(this,`sky`,void 0),n(this,`ocean`,void 0),n(this,`hero`,void 0),n(this,`env`,void 0),n(this,`foam`,void 0),n(this,`surfer`,void 0),n(this,`post`,void 0),n(this,`cur`,l4()),n(this,`rider`,{x:.5,y:.5,top:.4,bottom:.6,tube:!1}),n(this,`showRider`,!0),n(this,`point`,new V),n(this,`normal`,{x:0,y:1,z:0}),n(this,`size`,new B),n(this,`cuts`,-1),n(this,`lastState`,``),n(this,`sprayAcc`,0),n(this,`roar`,0),this.tier=t,this.rig=r;let o=this.cfg=p[t];this.noise=b8(o.noiseSize,o.anisotropy),this.u=v3(o,this.noise),this.sky=new ix(o,this.u),this.ocean=new C8(o,this.u),this.hero=new a6(o,this.u),this.env=new d8(this.u,t,o.anisotropy),this.foam=new y8(o,this.u),this.surfer=new _x(o),this.surfer.addLights(this.scene),this.scene.add(this.surfer.group,this.hero.mesh,this.hero.fringe,this.ocean.mesh,this.env.group,this.sky.mesh,this.foam.group),this.hero.fringe.visible=o.tornLip,this.post=o.post===`none`?null:new tx(o),this.arrive(e,i,a)}arrive(e,t,n){let i=r[t];y3(this.u,i.look),this.surfer.setLight(i.look),this.env.arrive(t,n),this.sky.bakeEnvironment(e,this.cfg,this.u)}setSize(e){e.getDrawingBufferSize(this.size),this.post?.setSize(this.size.x,this.size.y)}event(e,t){this.roar=Math.max(this.roar,vx[e]??0);let n=Math.min(1.5,.8+t*.175),r=-Math.sign(this.cur.rail||1);switch(e){case`CLEAN LIP`:this.throwWater(.9),this.rig.punch(8);break;case`BARREL EXIT`:this.throwWater(2.4),this.rig.punch(15),this.rig.bump(.45);break;case`LATE DROP`:this.throwWater(.7),this.rig.punch(10),this.rig.bump(.35);break;case`SNAP`:case`CUTBACK`:this.throwWater(.8*n),this.rig.punch(4*n),this.rig.lean(r*.075*n);break;case`CARVE`:this.throwWater(.3*n),this.rig.lean(r*.03*n);break;case`CLOSE CALL`:case`FLOATER`:this.rig.punch(6),this.rig.lean(r*.04);break;case`FLOW FULL`:this.rig.punch(9);break;case`BARREL`:this.rig.punch(12)}}get cheer(){return this.env.cheer.value}throwWater(e){let t=this.cur;this.foam.splash(t.x,t.y,t.z,e*Math.min(1,.4+this.cfg.particles/1e3))}update(e,t,n,r){let i=this.cur,a=e.prev,c=e.surfer;u4(c,i),e.cuts===this.cuts?(i.x=s(a.x,c.x,t),i.y=s(a.y,c.y,t),i.z=s(a.z,c.z,t),i.heading=a.heading+u(c.heading-a.heading)*t,i.airYaw=Math.abs(c.airYaw-a.airYaw)<1?s(a.airYaw,c.airYaw,t):c.airYaw,i.airRoll=Math.abs(c.airRoll-a.airRoll)<1?s(a.airRoll,c.airRoll,t):c.airRoll):(this.cuts=e.cuts,this.rig.snap(),this.foam.clearTrail(),this.surfer.snap(e.state===`PADDLE`||e.state===`TAKEOFF`));let d=e.clock,f=e.wave;x3(this.u,f,d,l8(f));let p=e.state===`PAUSED`?`RIDE`:e.state;hy(i.x,i.z,d,f,this.normal),this.surfer.update(i,p,this.normal,d,n,r),this.rig.rush=+(e.score.pocketTimer>0),this.rig.update(this.camera,i,f,p,this.surfer.head,d,n,r,this.size.x/Math.max(1,this.size.y)),this.surfer.group.visible=this.showRider,this.point.set(i.x,i.y+.9,i.z).project(this.camera),this.rider.x=this.point.x*.5+.5,this.rider.y=.5-this.point.y*.5,this.rider.tube=this.rig.tube>.3,this.point.set(i.x,i.y+1.9,i.z).project(this.camera),this.rider.top=.5-this.point.y*.5,this.point.set(i.x,i.y-.1,i.z).project(this.camera),this.rider.bottom=.5-this.point.y*.5;let m=p===`AIR`||p===`WIPEOUT`,h=my(i.x,i.z,d,f);if(this.u.uSurfer.value.set(i.x,h,i.z,.62*o(1-(i.y-h)*.5,0,1)),this.u.uTubeCam.value=this.rig.tube,p!==this.lastState&&(p===`WIPEOUT`&&(this.foam.splash(i.x,h,i.z,1.5),this.rig.bump(.9)),this.lastState===`AIR`&&p===`RIDE`&&(this.foam.splash(i.x,h,i.z,1.2),this.rig.bump(.5),this.rig.punch(7)),this.lastState=p),i.pumpFx>.9&&p===`RIDE`&&this.rig.punch(2.5),n>0){this.railSpray(i,p,n,h);let e=p===`RIDE`||p===`TAKEOFF`||p===`BARREL`||p===`TITLE`||p===`RESULTS`,t=f.t>0?7:1.4;this.foam.update(n,f,d,t,i.x-Math.cos(i.heading)*.8,i.z-Math.sin(i.heading)*.8,e?o(.35+i.speed*.05+Math.abs(i.rail)*.3,0,.95):m?0:.12)}this.foam.setPixelScale(this.size.y,this.camera.fov),this.ocean.update(this.camera.position),this.hero.update(d),this.roar=Math.max(0,this.roar-n);let g=p===`AIR`||p===`BARREL`||this.roar>0?1:p===`TITLE`||p===`RESULTS`?.6:.12;this.env.cheer.value=l(this.env.cheer.value,g,g>this.env.cheer.value?7:1.6,n),this.env.update(f,d),this.sky.update(d)}railSpray(e,t,n,r){if(t!==`RIDE`&&t!==`TITLE`&&t!==`TAKEOFF`&&t!==`RESULTS`)return;let i=Math.abs(e.rail),a=(14+i*i*230+e.pumpFx*90)*o(e.speed/8,0,1.4)*(this.cfg.particles/500);this.sprayAcc=Math.min(this.sprayAcc+a*n,12);let s=Math.cos(e.heading),c=Math.sin(e.heading),l=-Math.sign(e.rail||1);for(;this.sprayAcc>=1;){--this.sprayAcc;let t=Math.random(),n=Math.random(),a=Math.random(),o=-.75+t*.7,u=(.8+n*2.6)*i+.3;this.foam.emit(e.x+s*o,r+.08,e.z+c*o,s*e.speed*(.45+.3*a)-c*l*u,.7+a*2.7*(.3+i),c*e.speed*.4+s*l*u,.05+n*.15,.55+.4*i,.35+t*.45)}}render(e){e.info.reset(),this.post?(this.post.vignette.value=s(.16,.5,this.rig.tube),this.post.render(e,this.scene,this.camera)):e.render(this.scene,this.camera)}textureMB(e){let t=this.size.x*this.size.y,n=this.noise.image.width*this.noise.image.height*4*1.34;return n+=this.sky.textureBytes+this.env.textureBytes+4096,(n+=this.post?this.post.textureBytes+t*8:t*(e?36:8))/1048576}dispose(){this.sky.dispose(),this.ocean.dispose(),this.hero.dispose(),this.env.dispose(),this.foam.dispose(),this.surfer.dispose(),this.post?.dispose(),this.noise.dispose(),this.scene.clear()}},bx=(e,t)=>`<svg viewBox="${e}" aria-hidden="true" focusable="false">${t}</svg>`,xx=e=>bx(`0 0 24 24`,e),Sx=(e,t=2.6)=>`<path d="${e}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,Cx={surf:xx(`<path d="M1 20c5 0 7-3 8-7s5-7 9-6c4 1 5 5 2 6-1-2-4-1-4 2 0 3 3 5 7 5z" fill="currentColor"/>${Sx(`M4 8l7-4`)}`),clock:xx(`<circle cx="12" cy="14" r="7.6" fill="none" stroke="currentColor" stroke-width="2.6"/>${Sx(`M12 14V9.6M9.4 2.4h5.2M12 2.6v3M18.6 6l1.6 1.6`)}`),ring:xx(`<path fill-rule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 6a4 4 0 110 8 4 4 0 010-8z" fill="currentColor"/><path d="M8 3l2.4 5M16 3l-2.4 5M8 21l2.4-5M16 21l-2.4-5" stroke="#fff8ec" stroke-width="2.4"/>`),sun:xx(`<circle cx="12" cy="12" r="5" fill="currentColor"/>${Sx(`M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M19.2 4.8l-1.7 1.7M6.5 17.5l-1.7 1.7`)}`),friends:xx(`<circle cx="8" cy="7.4" r="4" fill="currentColor"/><circle cx="17" cy="8.4" r="3.2" fill="currentColor"/><path d="M.8 20.6c0-5 3-7.4 7.2-7.4s7.2 2.4 7.2 7.4zM16.8 20.6c.2-3-.6-5.4-2-7 5-1.4 8.4 1.6 8.4 7z" fill="currentColor"/>`),sliders:xx(`${Sx(`M3 6h18M3 12h18M3 18h18`,2.2)}<circle cx="8" cy="6" r="3" fill="currentColor"/><circle cx="16" cy="12" r="3" fill="currentColor"/><circle cx="7" cy="18" r="3" fill="currentColor"/>`),sound:xx(`<path d="M2 9h4l6-5v16l-6-5H2z" fill="currentColor"/>${Sx(`M15.5 9a4.5 4.5 0 010 6M18.4 6.400a8.4 8.4 0 010 11.2`,2.2)}`),pin:xx(`<path fill-rule="evenodd" d="M12 1.6a7.8 7.8 0 00-7.8 7.800C4.2 15 12 22.6 12 22.600S19.8 15 19.8 9.400A7.8 7.8 0 0012 1.600zm0 5a2.9 2.9 0 110 5.8 2.9 2.9 0 010-5.800z" fill="currentColor"/>`),next:xx(Sx(`M4 12h15M13 5.600l6.4 6.4-6.4 6.4`,3.2)),back:xx(Sx(`M20 12H5M11 5.600L4.6 12l6.4 6.4`,3.2)),copy:xx(`<rect x="7.6" y="7.6" width="13" height="14" rx="3" fill="currentColor"/><path d="M4.6 16.400V5.600a3 3 0 013-3h8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`),again:xx(Sx(`M20 12a8 8 0 11-2.6-5.900M20.4 2.600v4.800h-4.8`,3)),skip:xx(`<path d="M3 4.600l9 7.4-9 7.400zM12 4.600l9 7.4-9 7.400z" fill="currentColor"/>`),up:xx(Sx(`M4.6 15.400L12 7.600l7.4 7.8`,3.8)),down:xx(Sx(`M4.6 8.600L12 16.400l7.4-7.8`,3.8)),slow:xx(`<rect x="4.6" y="4" width="5" height="16" rx="2.2" fill="currentColor"/><rect x="14.4" y="4" width="5" height="16" rx="2.2" fill="currentColor"/>`),launch:xx(`<path d="M12 1.600l6.2 7h-3.700v6h-5v-6H5.800z" fill="currentColor"/><path d="M2 21.400c5 0 6-3.6 10-3.600s5 3.6 10 3.600z" fill="currentColor"/>`),tube:xx(`<path d="M2 21.600C1 10 7 2.4 14 2.400c5.4 0 8.4 4 8.4 8 0 4.4-3.4 7-6.8 7-3 0-5-2-5-4.6 0-2.2 1.6-3.8 3.6-3.8 1.6 0 2.8 1 2.8 2.6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`),pump:xx(`<path d="M13.8 1.600L4.6 13.400h6l-1.4 9 9.6-12.400h-6.200z" fill="currentColor"/>`)},wx=(e=`grin`)=>bx(`0 0 150 130`,`
<path d="M8 122C6 74 26 20 76 14c34-4 60 16 58 42-1 18-22 26-34 15-6-6-4-16 5-17-8-12-30-6-34 16-5 26 20 44 66 52z" fill="#12c9c0" stroke="#2b1055" stroke-width="6" stroke-linejoin="round"/>
<path d="M20 116C20 78 36 38 70 30c-22 20-30 54-20 86z" fill="#0a9fb0"/>
<path d="M36 50C46 26 70 10 98 16c22 4 36 22 32 42-2 10-14 14-22 9 10-2 13-12 8-20-8-13-24-16-38-10-3 9-13 9-16 3-3 10-14 13-18 6-2 6-7 7-8 4z" fill="#fff8ec" stroke="#2b1055" stroke-width="5" stroke-linejoin="round"/>
<g stroke="#2b1055" stroke-width="5" stroke-linejoin="round"><path d="M22 66h28q4 0 3 5l-2 9q-2 8-11 8h-6q-8 0-10-8zM58 66h26q4 0 2 5l-3 9q-2 8-10 8h-5q-8 0-9-8z" fill="#2b1055"/><path d="M14 66h74"/></g>
<path d="M29 72l7 0-5 9zM64 72l7 0-5 9z" fill="#ff7fb2"/>
${e===`cheer`?`<path d="M36 94h36q-2 22-18 22T36 94z" fill="#fff" stroke="#2b1055" stroke-width="5" stroke-linejoin="round"/><path d="M44 108q10-6 20 0-4 7-10 7t-10-7z" fill="#ff4f7b"/>`:e===`phew`?`<ellipse cx="54" cy="103" rx="8" ry="7" fill="#fff" stroke="#2b1055" stroke-width="5"/><path d="M96 78q9 12 0 18-9-6 0-18z" fill="#bff4ff" stroke="#2b1055" stroke-width="4"/>`:`<path d="M36 96q18 18 36-2" fill="none" stroke="#2b1055" stroke-width="6" stroke-linecap="round"/>`}`),Tx=bx(`0 0 100 100`,`<g class="rays">`+Array.from({length:12},(e,t)=>`<path d="M46 9L50 -4 54 9z" fill="#ffd23e" stroke="#2b1055" stroke-width="3" stroke-linejoin="round" transform="rotate(${t*30} 50 50)"/>`).join(``)+`</g><circle cx="50" cy="50" r="38" fill="#ffc21f"/><path d="M20 38h60" stroke="#2b1055" stroke-width="5"/><path d="M20 38h27l-3 14q-2 7-10 7-9 0-11-8zM53 38h27l-3 13q-2 8-11 8-8 0-10-7z" fill="#2b1055"/><path d="M27 43h8l-6 9zM60 43h8l-6 9z" fill="#ff7fb2"/><path d="M34 69q16 14 32 0" fill="none" stroke="#2b1055" stroke-width="5.5" stroke-linecap="round"/>`),Ex=bx(`0 0 100 100`,`<circle cx="50" cy="50" r="38" fill="#12c9c0"/><path d="M12 54A38 38 0 0150 12c26 0 38 18 37 34-2 18-18 28-32 24-12-4-16-18-8-26 6-6 16-3 17 4" fill="none" stroke="#fff8ec" stroke-width="8" stroke-linecap="round"/><path d="M15 66q14-10 26 2t26 4 18-6A38 38 0 0115 66z" fill="#0a7f9c"/>`);function Q(e,t=``,n=``,r){let i=document.createElement(e);return t&&(i.className=t),n&&(i.textContent=n),r?.appendChild(i),i}function e5(e,t,n){let r=Q(`span`,t,``,n);return r.setAttribute(`aria-hidden`,`true`),r.innerHTML=e,r}function $(e,t,n,r=``,i){let a=Q(`button`,r,``,n);return i&&e5(Cx[i],`icon`,a),t5(a,e),a.type=`button`,a.addEventListener(`click`,t),a}function t5(e,t){let n=e.querySelector(`.icon`);e.replaceChildren(...n?[n]:[]);for(let n of t.split(/( \([^)]*\))/))n.startsWith(` (`)?Q(`span`,`key`,n,e):n&&e.append(n)}var n5=e=>Math.round(e).toLocaleString(`en-US`),r5=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,i5=`BOMBORA`,a5=`A Surfing Simulator`,o5=`Bombora Beach`,s5=`BOMBORA`,c5=`Class Mode`,l5=`Learn to Surf`,u5=class{constructor(e){n(this,`last`,``),n(this,`node`,void 0),this.node=e}set(e){e!==this.last&&(this.last=e,this.node.textContent=e)}},d5=new Set([`WIPEOUT`,`BARREL`,`AIR`,`CLEAN EXIT`,`CLOSE CALL`,`BARREL EXIT`,`LATE DROP`]),f5=`Keep holding`,p5=new Set([`AIR`,`BARREL EXIT`]),m5=new Set([`TAKE OFF`]),h5={"MISSED IT":`Press Space when the wave lifts you`,"TOO SLOW":`Pump`,"NOT AT THE LIP":`Climb`,"WRONG ANGLE":`Climb`,"FLOW FULL":`Moves score ×${J.pocketMultiplier} for ${J.pocketDuration} s`},g5={"MISSED IT":`Tap Stand up when the wave lifts you`},_5={PUMP:[`Pump!`,`good`],EARLY:[`Too early`,`miss`],LATE:[`Too late`,`miss`],"TOO HIGH":[`Too high`,`miss`]},v5={paddle:[`W`,`Paddle`],takeoff:[`Space`,`Stand up now`],drop:[`A`,`Drop down`],pump:[`W`,`Pump now`],climb:[`D`,`Climb up`],launch:[`Space`,`Launch`],slow:[`S`,`Slow down, barrel behind`],tuck:[`Shift`,`Hold! Barrel opening`],barrelUp:[`Shift + D`,`Up a little`],barrelDown:[`Shift + A`,`Down a little`],run:[`W`,`Pump! Foam behind you`],exit:[`D`,`Hold to exit over the top`],fallBack:[`S`,`Slow down, let the wave catch up`],deeper:[`Shift + S`,`Hold both to go deeper`],ease:[`Shift`,`Let go of S! It is closing`]},y5={paddle:[`Paddle`,`Hold it`],takeoff:[`Stand up`,`Now`],drop:[`Drop`,`Go down`],pump:[`Pump`,`Now`],climb:[`Climb`,`Go up`],launch:[`Launch`,`Now`],slow:[`Slow`,`Barrel behind`],tuck:[`Tuck`,`Hold! Barrel opening`],barrelUp:[`Tuck + Climb`,`A little`],barrelDown:[`Tuck + Drop`,`A little`],run:[`Pump`,`Foam behind you`],exit:[`Climb`,`Hold to exit`],fallBack:[`Slow`,`Let the wave catch up`],deeper:[`Tuck + Slow`,`Go deeper`],ease:[`Tuck`,`Let go of Slow!`]},b5=`Let go of Tuck first`,x5={caught:[`Caught by the foam`,`Pump with W to stay ahead`],closeout:[`Closed out`,`Hold D near the end to exit`],lip:[`Lip on the head`,`Hold Shift in the barrel`],landing:[`Bad landing`,`Let go before you land`],slow:[`Too slow`,`Pump with W, low on the wave`],wall:[`Hit the barrel wall`,`Tap A and D inside`],shut:[`The barrel shut`,`Pump out sooner`],stoodUp:[`Stood up in the barrel`,`Keep Shift held`]},S5={caught:`Pump to stay ahead`,closeout:`Hold Climb near the end to exit`,lip:`Hold Tuck in the barrel`,slow:`Pump low on the wave`,wall:`Tap Climb and Drop inside`,stoodUp:`Keep Tuck held`,shut:`Hop from Tuck to Pump sooner`},C5={early:[`Early barrel`,`It opens right away. Airs come after`],late:[`Late barrel`,`Airs first. The barrel comes at the end`],double:[`Two barrels`,`Out of one, then into the next`]},w5=(e,t,n)=>e?`Moves ×${J.pocketMultiplier}`:t?`Flow lost`:n>0?`Flow +${n}`:`Flow`,T5=5,E5=1100,e7=2600,t7=[`Foam`,`Barrel`,`Pocket`,`Shoulder`];function n7(e){let t=[-22,-8,3,14,42];if(e<=t[0])return 0;for(let n=0;n<4;n++)if(e<t[n+1])return(n+(e-t[n])/(t[n+1]-t[n]))/4;return 1}var r7=e=>e.state===`BARREL`?e.score.combo*J.barrelMultiplier*(J.barrelShallow+(J.barrelDeep-J.barrelShallow)*e.depth):e.score.multiplier,i7=e=>1+(J.barrelDeep/J.barrelShallow-1)*e,a7=95,o7=e=>({height:Math.round(o(e*.17,72,150)),gap:Math.round(o(e*.185,108,190))}),s7=class{constructor(e){n(this,`root`,void 0),n(this,`time`,void 0),n(this,`wave`,void 0),n(this,`score`,void 0),n(this,`best`,void 0),n(this,`speed`,void 0),n(this,`combo`,void 0),n(this,`section`,void 0),n(this,`live`,void 0),n(this,`flowFill`,void 0),n(this,`marker`,void 0),n(this,`bar`,void 0),n(this,`ghost`,void 0),n(this,`lastAim`,-1),n(this,`zones`,[]),n(this,`gauge`,void 0),n(this,`gaugeDot`,void 0),n(this,`callouts`,void 0),n(this,`flowWrap`,void 0),n(this,`flowBox`,void 0),n(this,`flowText`,void 0),n(this,`flowWas`,0),n(this,`flowGain`,0),n(this,`flowLost`,!1),n(this,`flowUntil`,0),n(this,`lastFlowLost`,!1),n(this,`lastMarker`,-1),n(this,`lastDot`,-1),n(this,`lastFlow`,-1),n(this,`lastZone`,-1),n(this,`lastPump`,!1),n(this,`lastTube`,!1),n(this,`lastRiding`,!1),n(this,`lastGoal`,-1),n(this,`lastCombo`,1),n(this,`shown`,0),n(this,`lastChain`,-1),n(this,`lastLip`,!1),n(this,`touch`,!1),n(this,`lastLearning`,!1),n(this,`lastPassed`,!1),n(this,`chain`,void 0),n(this,`letter`,void 0),n(this,`scoreBox`,void 0),n(this,`comboBox`,void 0),n(this,`width`,0),n(this,`height`,0),n(this,`size`,o7(800)),n(this,`rows`,[]),n(this,`rowTimers`,[0,0]),n(this,`tube`,void 0),n(this,`tubeTime`,void 0),n(this,`tubePoints`,void 0),n(this,`tubeDeep`,void 0),n(this,`lastInside`,!1),n(this,`lastKept`,!1),n(this,`lastDeep`,-1),n(this,`tubePay`,void 0),n(this,`lastShut`,!1),n(this,`card`,void 0),n(this,`cardTimer`,0),n(this,`cue`,void 0),n(this,`cueKey`,void 0),n(this,`cueText`,void 0),n(this,`lastCue`,null),n(this,`lastHeld`,!1),n(this,`tag`,void 0),n(this,`danger`,void 0),n(this,`lastThreat`,0),n(this,`lastX`,-1),n(this,`lastY`,-1),n(this,`tagTimer`,0),n(this,`hold`,void 0),n(this,`lastHold`,0),n(this,`nextText`,0),n(this,`tick`,0),this.root=Q(`div`,`hud`,``,e);let t=Q(`div`,`hud-tl`,``,this.root);this.time=new u5(Q(`div`,`hud-big`,``,t)),this.wave=new u5(Q(`div`,`hud-small`,``,t));let r=Q(`div`,`hud-tr`,``,this.root);this.scoreBox=Q(`div`,`hud-big score`,``,r),this.score=new u5(this.scoreBox),this.best=new u5(Q(`div`,`hud-small goal`,``,r));let i=Q(`div`,`hud-bar`,``,this.root);for(let e of t7)this.zones.push(Q(`span`,`zone`,e,i));this.marker=Q(`i`,`marker`,``,i),this.bar=i,this.ghost=Q(`i`,`marker ghost`,``,i),Q(`span`,`aim-tag`,`Arrow here`,i),this.danger=Q(`div`,`danger`,``,this.root),this.gauge=Q(`div`,`gauge`,``,this.root),this.letter=Q(`b`,`sweet`,`W`,this.gauge),this.gaugeDot=Q(`i`,``,``,this.gauge),this.tag=Q(`span`,`tag`,``,this.gauge);let a=Q(`div`,`hud-bc`,``,this.root),o=Q(`div`,`speed-line`,``,Q(`div`,`speedo`,``,a));this.speed=new u5(Q(`span`,`hud-speed`,``,o)),Q(`span`,`unit`,`km/h`,o);let s=Q(`div`,`flow-box`,``,a);this.flowBox=s,this.flowText=new u5(Q(`div`,`flow-label`,``,s)),this.flowWrap=Q(`div`,`flow`,``,s),this.flowFill=Q(`i`,``,``,this.flowWrap);let c=Q(`div`,`combo`,``,a);this.comboBox=Q(`div`,`combo-x`,``,c),this.combo=new u5(this.comboBox),this.chain=Q(`div`,`chain`,``,c),Q(`i`,``,``,this.chain),this.section=new u5(Q(`div`,`earned`,``,a)),this.callouts=Q(`div`,`callouts`,``,this.root),this.rows=[Q(`div`,`big-row`,``,this.callouts),Q(`div`,`small-row`,``,this.callouts)],this.tube=Q(`div`,`tube`,``,this.root),Q(`b`,``,`In the barrel`,this.tube),this.tubeTime=new u5(Q(`span`,`tube-time`,``,this.tube)),this.tubePoints=new u5(Q(`em`,``,``,this.tube));let l=Q(`div`,`deep`,``,this.tube);this.tubeDeep=Q(`i`,``,``,l),this.tubePay=new u5(Q(`small`,``,``,this.tube)),this.card=Q(`div`,`postcard`,``,this.root),this.cue=Q(`div`,`cue`,``,this.root),this.cueKey=new u5(Q(`kbd`,``,``,this.cue)),this.cueText=new u5(Q(`span`,``,``,this.cue)),this.hold=Q(`div`,`hold`,``,this.root),Q(`i`,``,``,this.hold),Q(`span`,``,`Back to paddle-out`,this.hold);let u=()=>{this.width=window.innerWidth,this.height=window.innerHeight,this.size=o7(this.height),this.gauge.style.height=`${this.size.height}px`,this.lastX=this.lastDot=-1};u(),window.addEventListener(`resize`,u),this.live=Q(`div`,`sr-only`,``,this.root),this.live.setAttribute(`aria-live`,`polite`)}show(e){if(this.root.classList.toggle(`on`,e),!e)for(let e of this.rows)e.replaceChildren()}place(e,t){this.card.replaceChildren(),Q(`b`,``,e,this.card),Q(`small`,``,t,this.card),this.card.classList.remove(`go`),this.card.offsetWidth,this.card.classList.add(`go`),clearTimeout(this.cardTimer),this.cardTimer=window.setTimeout(()=>this.card.classList.remove(`go`),3200)}settle(){this.shown=1/0,this.nextText=this.tick=0}setTouch(e){this.touch=e,this.letter.textContent=e?``:`W`,this.lastCue=null}pulse(e){e.classList.contains(`pulse`)||(e.classList.add(`pulse`),setTimeout(()=>e.classList.remove(`pulse`),260))}timing(e,t){this.tag.textContent=e,this.gauge.classList.remove(`good`,`miss`),this.gauge.offsetWidth,this.gauge.classList.add(t),clearTimeout(this.tagTimer),this.tagTimer=window.setTimeout(()=>this.gauge.classList.remove(`good`,`miss`),650)}callout(e){let t=_5[e.type];if(t){this.timing(t[0],t[1]);return}if(m5.has(e.type))return;let n=d5.has(e.type),r=+!n;if(e.type===`BARREL`){this.live.textContent=`Barrel`;return}this.card.classList.remove(`go`);let i=Q(`div`,`callout ${d5.has(e.type)?`big`:``} ${e.type===`WIPEOUT`?`bad`:``} ${p5.has(e.type)?`glory`:``} ${e.type===`FLOW FULL`?`full`:``}`);Q(`span`,``,e.type,i),e.points>0&&Q(`em`,``,`+${n5(e.points)}`,i);let a=e.cause&&x5[e.cause],o=a&&(this.touch&&S5[e.cause]||a[1]);a&&(Q(`strong`,``,a[0],i),Q(`small`,``,o,i)),e.flowLost&&(this.flowLost=!0,this.flowGain=0,this.flowUntil=performance.now()+e7,Q(`em`,`lost`,`Flow lost`,i)),e.lost&&Q(`em`,`lost`,`−${n5(e.lost)} barrel points`,i);let s=this.touch&&g5[e.type]||h5[e.type]||e.note;s&&Q(`small`,``,s,i),a&&this.rows[1].replaceChildren(),this.rows[r].replaceChildren(i),clearTimeout(this.rowTimers[r]),this.rowTimers[r]=window.setTimeout(()=>i.remove(),a?2200:e.type===`FLOW FULL`?2e3:n?1500:1e3),e.type!==`CARVE`&&(this.live.textContent=a?`${e.type}. ${a[0]}. ${o}.`:e.points>0?`${e.type}, ${e.points}`:e.type)}showGoal(e){let t=Math.floor(e.total/10);if(t===this.lastGoal)return;this.lastGoal=t;let n=o4(e.total,e.mode);this.best.set(n?`Grade ${a4(e.total,e.mode)}, ${n5(n.missing)} to ${n.grade}`:`Grade S`)}words(e){let t=e.total;if(t<this.shown&&(this.shown=t),t-this.shown>150&&this.pulse(this.scoreBox),this.shown=t-this.shown<4?t:this.shown+(t-this.shown)*.55,this.score.set(n5(this.shown)),this.combo.set(`×${r7(e).toFixed(1)}`),e.state===`BARREL`&&(this.tubePay.set(`Deeper pays more: ×${i7(e.depth).toFixed(1)}`),this.tubeTime.set(`${e.inside.toFixed(1)} s`),this.tubePoints.set(`+${n5(e.score.barrelPoints)}`)),this.tick++%3!=0)return;if(this.speed.set(String(Math.round(e.surfer.speed*3.6))),e.lesson){this.lessonWords(e.lesson);return}let n=e.mode===`class`,r=`Wave ${e.waveIndex+1} of ${e.waves.length}`;this.time.set(n?r:r5(e.timeLeft));let i=e.spec.kind&&C5[e.spec.kind][0];this.wave.set(n?`${i??`Class Mode`}, ${e.spec.height.toFixed(1)} m`:`${r}, ${i?i.toLowerCase():`${e.spec.height.toFixed(1)} m`}`),this.showGoal(e),this.section.set(e.state===`PADDLE`?`Paddle`:`+${n5(e.score.score)}`)}lessonWords(e){let{need:t,unit:n,goal:r}=e.lesson;this.time.set(e.passed?`Got it`:n===`times`?`${Math.floor(e.done)} of ${t}`:`${e.done.toFixed(1)} of ${t} s`),this.wave.set(r),e.passed!==this.lastPassed&&(this.lastPassed=e.passed,this.root.classList.toggle(`passed`,e.passed))}point(e,t){this.lastAim=e,this.zones.forEach((t,n)=>t.classList.toggle(`aim`,n===e)),this.bar.classList.toggle(`aiming`,e>=0),e<0||(this.ghost.style.setProperty(`--from`,`${t}%`),this.ghost.style.setProperty(`--to`,`${e*25+12.5}%`))}update(e,t){let n=e.surfer,r=performance.now(),i=e.lesson!==null;i!==this.lastLearning&&(this.lastLearning=i,this.lastPassed=!1,this.root.classList.toggle(`learning`,i),this.root.classList.remove(`passed`),this.lastGoal=-1,this.nextText=this.tick=0),r>=this.nextText&&(this.nextText=r+a7,this.words(e)),e.score.combo!==this.lastCombo&&(e.score.combo>this.lastCombo&&this.pulse(this.comboBox),this.lastCombo=e.score.combo,this.comboBox.classList.toggle(`hot`,e.score.combo>=2));let a=e.score.combo>1?Math.ceil(e.score.comboTimer/J.comboWindow*20)/20:0;a!==this.lastChain&&(this.lastChain=a,this.chain.firstElementChild.style.transform=`scaleX(${a})`);let s=e.cue,c=this.touch&&e.input.tuck&&(s===`run`||s===`pump`),l=e.state===`BARREL`,u=l&&s===`tuck`;if(s!==this.lastCue||c!==this.lastHeld||u!==this.lastKept){if(this.lastCue=s,this.lastHeld=c,this.lastKept=u,s){let e=(this.touch?y5:v5)[s];this.cueKey.set(e[0]),this.cueText.set(c?b5:u?f5:e[1])}let e=s===`launch`;e!==this.lastLip&&(this.lastLip=e,this.gauge.classList.toggle(`lip`,e)),this.cue.className=`cue ${s?`on`:``} ${s===`run`||s===`ease`?`hot`:s===`deeper`?`dare`:s===`tuck`&&!u?`call`:s===`launch`?`fly`:``}`}if(e.lesson&&s&&this.cueText.set(e.lesson.says(e)??(c?`Let go of Tuck first`:u?f5:(this.touch?y5:v5)[s][1])),l!==this.lastInside&&(this.lastInside=l,this.tube.classList.toggle(`on`,l),this.root.classList.toggle(`inside`,l),l)){for(let e of this.rows)e.replaceChildren();this.nextText=0}let d=l?Math.round(e.depth*20)/20:0;d!==this.lastDeep&&(this.lastDeep=d,this.tubeDeep.style.transform=`scaleX(${d})`);let f=e.closing&&e.depth>.35;f!==this.lastShut&&(this.lastShut=f,this.tube.classList.toggle(`shutting`,f));let p=Math.round(e.threat*10)/10;p!==this.lastThreat&&(this.lastThreat=p,this.danger.style.opacity=String(p),this.danger.style.visibility=p>0?`visible`:`hidden`);let m=e.state===`RIDE`||e.state===`BARREL`||e.state===`TAKEOFF`;m!==this.lastRiding&&(this.lastRiding=m,this.gauge.classList.toggle(`on`,m),m||this.gauge.classList.remove(`good`,`miss`));let h=Math.round(o(t.tube?.3:t.x,.2,.85)*this.width),g=Math.round(o(t.tube?.55:t.y,.3,.68)*this.height);(h!==this.lastX||g!==this.lastY)&&(this.lastX=h,this.lastY=g,this.gauge.style.transform=`translate(${h-this.size.gap}px, ${g-Math.round(this.size.height*.57)}px)`);let _=Math.round(n7(n.r-e.wave.lead*.8)*200)/2;_!==this.lastMarker&&(this.lastMarker=_,this.marker.style.transform=`translateX(${_}%)`);let v=Math.min(3,Math.floor(_/25));v!==this.lastZone&&(this.lastZone=v,this.zones.forEach((e,t)=>e.classList.toggle(`here`,t===v)));let y=e.lesson?.aim(e)??null,b=y?t7.indexOf(y):-1;b!==this.lastAim&&this.point(b,_);let x=e.wave.hollow>.6;x!==this.lastTube&&(this.lastTube=x,this.zones[1].classList.toggle(`open`,x));let S=Math.round(o(n.face,-.05,1.25)*100)/1.3;S!==this.lastDot&&(this.lastDot=S,this.gaugeDot.style.transform=`translateY(${(o(S+2,0,100)*this.size.height/100).toFixed(1)}px)`),e.pumpReady!==this.lastPump&&(this.lastPump=e.pumpReady,this.gauge.classList.toggle(`ready`,e.pumpReady));let C=e.score.pocketTimer>0,w=Math.round(C?e.score.pocketTimer/8*100:e.score.flow);w!==this.lastFlow&&(this.lastFlow=w,this.flowFill.style.transform=`scaleX(${w/100})`,this.flowWrap.classList.toggle(`full`,C));let T=Math.round(e.score.flow-this.flowWas);this.flowWas=e.score.flow,T>=T5?(this.flowGain=T,this.flowLost=!1,this.flowUntil=r+E5):this.flowUntil>0&&r>this.flowUntil&&(this.flowUntil=this.flowGain=0,this.flowLost=!1),this.flowText.set(w5(C,this.flowLost,this.flowGain)),this.flowLost!==this.lastFlowLost&&(this.lastFlowLost=this.flowLost,this.flowBox.classList.toggle(`lost`,this.flowLost));let E=Math.round(o(e.resetHold,0,1)*20)/20;E!==this.lastHold&&(this.lastHold=E,this.hold.classList.toggle(`on`,E>.1),this.hold.firstElementChild.style.width=`${E*100}%`)}};function c7(e){let t=null;for(let n of Object.keys(e.causes))(!t||e.causes[n]>e.causes[t])&&(t=n);return t&&e.causes[t]>1?t:e.missed>0?`missed`:e.longestBarrel<.5?t??`noBarrel`:e.biggestAir<=0?t??`noAir`:t||(e.deepest<.5?`shallow`:`spin`)}var l7=[[`W`,`Pump low on the wave`],[`A / D`,`Drop down, climb up`],[`Shift`,`Hold as the barrel opens`]],u7=[[`Pump`,`Tap low on the wave`],[`Climb / Drop`,`Left thumb steers`],[`Tuck`,`Hold as the barrel opens`]];function d7(e,t,n,r){let i=Q(`div`,`panel onboard`,``,e);e5(wx(`grin`),`mascot`,i);let a=Q(`div`,`cards`,``,i);(t?u7:l7).forEach(([e,n],r)=>{let i=Q(`div`,`card c${r}`,``,a);if(Q(`kbd`,``,e,i),Q(`h3`,``,n,i),r===0){let e=Q(`div`,`gauge demo`,``,i);Q(`b`,`sweet`,t?``:`W`,e),Q(`i`,``,``,e)}});let o=Q(`div`,`nav inline`,``,i);$(`Go (Enter)`,n,o,`primary`,`surf`),$(`Try one lesson first (L)`,r,o,`b-learn`,`ring`)}function f7(e,t,n,r,i,a,o=null,s=null,c=null){let l=Q(`div`,`panel settings`,``,e);Q(`h2`,``,`Settings`,l);let u=Q(`div`,`rows`,``,l),d=(e,t)=>{let n=Q(`label`,`row`,``,u);Q(`span`,``,e,n),n.appendChild(t)},f=(e,t,n)=>{let r=Q(`select`);for(let[t,n]of e){let e=Q(`option`,``,n,r);e.value=t}return r.value=t,r.addEventListener(`change`,()=>{n(r.value),i()}),r},p=(e,t)=>{let n=Q(`input`);return n.type=`range`,n.min=`0`,n.max=`1`,n.step=`0.05`,n.value=String(e),n.addEventListener(`input`,()=>{t(Number(n.value)),i()}),n},m=(e,t)=>{let n=Q(`input`);return n.type=`checkbox`,n.checked=e,n.addEventListener(`change`,()=>{t(n.checked),i()}),n};if(d(`Quality`,f([[`auto`,`Auto (${n()})`],[`high`,`High`],[`mid`,`Mid`],[`low`,`Low`],[`potato`,`Potato`]],t.quality,e=>{t.quality=e})),d(`Effects volume`,p(t.sfx,e=>{t.sfx=e})),d(`Music volume`,p(t.music,e=>{t.music=e})),d(r?`Mute`:`Mute (M)`,m(t.muted,e=>{t.muted=e})),d(`Reduced motion`,f([[`auto`,`Follow system`],[`on`,`On`],[`off`,`Off`]],t.reducedMotion,e=>{t.reducedMotion=e})),d(`Touch buttons`,f([[`auto`,`Auto`],[`on`,`Always`],[`off`,`Never`]],t.touch,e=>{t.touch=e})),d(`Autopilot rides for you`,m(t.assist,e=>{t.assist=e})),c){let e=Q(`div`,`row`,``,u);Q(`span`,``,`How the game runs here`,e),$(`Device report`,c,e)}if(o){let e=Q(`div`,`row`,``,u);Q(`span`,``,`Learn to Surf`,e);let t=$(`Clear the ticks`,()=>{o(),t.textContent=`Cleared`,t.disabled=!0},e)}if(s){let e=Q(`div`,`row share-row`,``,u);Q(`span`,``,s.count===1?`Last session, for a playtest`:`Last ${s.count} sessions, for a playtest`,e);let t=$(`Copy the lines`,()=>s.copy(t,e),e)}Q(`h3`,``,`Controls`,l);let h=Q(`dl`,`keys`,``,l);for(let[e,t]of r?ee:j)Q(`dt`,``,e,h),Q(`dd`,``,t,h);$(`Done`,a,l,`primary`)}var p7=(e,t,n,r,i)=>`${s5}: ${n5(e)}, ${t}, ${n===`class`?`Class`:`3 minutes`}, ${r}, code ${i}. Beat that.`,m7={missed:[`Press Space as soon as it says Stand up`,`Tap Stand up as soon as it lights up`],noBarrel:[`Hold Shift when the barrel opens`,`Hold Tuck when the barrel opens`],noAir:[`Hold Space on the way up to launch`,`Hold Launch on the way up to fly`],shallow:[`Hold Shift and S in the barrel. Deeper pays up to ×5`,`Hold Tuck and Slow in the barrel. Deeper pays up to ×5`],spin:[`Hold A or D in the air. A half turn adds points`,`Hold Climb or Drop in the air. A half turn adds points`]},h7=(e,t)=>e in m7?m7[e][+!!t]:t&&S5[e]||x5[e][1];function g7(e){let t=e=>e<0?`none`:`${Math.round(e)} s`;return`${s5} session: ${e.mode===`class`?`Class`:`3 minutes`}, waves ${e.results.length}, grade ${a4(e.total,e.mode)}, falls ${e.falls}, first air ${t(e.firstAir)}, first barrel ${t(e.firstBarrel)}, time ${Math.round(e.time)} s`}var _7=new Set([`KeyW`,`KeyS`,`ArrowUp`,`ArrowDown`,`Space`]),v7=500,y7=class{constructor(e,t){n(this,`screen`,`none`),n(this,`root`,void 0),n(this,`act`,void 0),n(this,`back`,`title`),n(this,`fromSettings`,!1),n(this,`inLesson`,!1),n(this,`opened`,0),n(this,`share`,``),n(this,`copyButton`,null),n(this,`digits`,``),n(this,`codeMode`,`class`),n(this,`beat`,0),n(this,`drawCode`,()=>{}),n(this,`drawPlace`,()=>{}),n(this,`drawSound`,()=>{}),this.root=Q(`div`,`menu`,``,e),this.act=t,this.root.addEventListener(`keydown`,e=>{if(e.repeat&&(e.code===`Enter`||e.code===`Space`)||_7.has(e.code)&&(this.screen===`lesson`||this.screen===`results`)&&(e.repeat||performance.now()-this.opened<v7)||this.screen===`code`&&this.typeCode(e)){e.preventDefault();return}let t=this.screen===`lessons`&&!e.repeat?Ty[Number(/^(?:Digit|Numpad)([1-6])$/.exec(e.code)?.[1]??0)-1]:void 0;if(t){e.preventDefault(),this.act.click(),this.act.lesson(t.id);return}let n=e.code===`ArrowDown`||e.code===`KeyS`?1:e.code===`ArrowUp`||e.code===`KeyW`?-1:0,r=e.target.tagName;if(n===0||r===`SELECT`||r===`TEXTAREA`)return;let i=[...this.root.querySelectorAll(`button, input, select`)].filter(e=>e.offsetParent),a=i.indexOf(document.activeElement);i[Math.max(0,Math.min(i.length-1,a+n))]?.focus(),e.preventDefault()})}open(e){return this.screen=e,this.opened=performance.now(),this.root.className=`menu on ${e}`,this.root.replaceChildren(),this.root}focusFirst(){this.root.querySelector(`button.primary`)?.focus({preventScroll:!0})}hide(){this.screen=`none`,this.root.className=`menu`,this.root.replaceChildren()}title(e,t,n){let r=Q(`div`,`title`,``,this.open(`title`));this.logo(r),Q(`p`,`sub`,a5,r);let i=Q(`div`,`nav`,``,r);$(`Paddle out (Enter)`,()=>{this.act.click(),this.act.start()},i,`primary`,`surf`),$(e.classBest>0?`${c5}, best ${n5(e.classBest)} (C)`:`${c5}, 60 seconds (C)`,()=>{this.act.click(),this.act.quick()},i,`b-class`,`clock`),$(`${l5} (L)`,()=>{this.act.click(),this.act.learn()},i,`b-learn`,`ring`),$(t>0?`Daily seed, best ${n5(t)}`:`Daily seed, ${n}`,()=>{this.act.click(),this.act.daily()},i,`b-daily`,`sun`),$(`Friend's code (F)`,()=>{this.act.click(),this.code()},i,`b-code`,`friends`),$(`Settings and controls`,()=>{this.act.click(),this.settings(e,`title`)},i,`b-plain`,`sliders`),this.soundButton(i,!0),this.placeChip(),Q(`p`,`foot`,e.best>0?`${o5}. Best session ${n5(e.best)}, grade ${e.bestGrade}.`:`${o5}. Eight waves, three minutes, best three count.`,r),Q(`p`,`enter`,`Enter: 3 minutes. C: 60 seconds. L: lessons.`,r),!e.noHomeCard&&(e.best>0||e.classBest>0||e.lessons.length>0)&&this.act.canInstall()&&this.homeCard(),this.focusFirst()}logo(e){let t=Q(`h1`,`logo`,``,e);t.setAttribute(`aria-label`,i5);for(let e of[`back`,`rim`,`face`]){let n=Q(`span`,e,``,t);n.setAttribute(`aria-hidden`,`true`),[...i5].forEach((e,t)=>{(t===1?e5(Tx,`o`,n):t===4?e5(Ex,`o`,n):Q(`span`,``,e,n)).style.setProperty(`--i`,String(t))})}}placeChip(){let e=Q(`div`,`place-chip`,``,this.root),t=Q(`div`,`here`,``,e),n=Q(`b`,``,``,t),r=Q(`small`,``,``,t),i=()=>{let t=this.act.place();n.textContent=t.name,r.textContent=t.line,e.classList.remove(`go`),e.offsetWidth,e.classList.add(`go`)};$(`Next beach (N)`,()=>{this.act.click(),this.act.nextPlace(),i()},e,`b-next`,`pin`),this.drawPlace=i,i()}nextPlace(){this.act.click(),this.act.nextPlace(),this.drawPlace()}homeCard(){let e=Q(`div`,`home-card`,``,this.root);Q(`b`,``,`Play without Wi-Fi`,e),Q(`p`,``,`Tap Share, then Add to Home Screen. Open it once from there while you are online.`,e),$(`Not now`,()=>{this.act.click(),this.act.noHomeCard(),e.remove(),this.focusFirst()},e)}soundButton(e,t=!1){let n=()=>t5(r,`Sound: ${this.act.muted()?`off`:`on`} (M)`),r=$(``,()=>{this.act.toggleSound(),this.act.click()},e,t?`b-plain`:`touch-only b-plain`,`sound`);this.drawSound=n,n()}soundChanged(){this.drawSound()}code(e=null){this.digits=e?av(e.seed):``,this.codeMode=e?.mode??`class`,this.beat=e?.beat??0;let t=Q(`div`,`title`,``,this.open(`code`));this.root.classList.add(`title`),this.numberPad(),this.logo(t),Q(`p`,`sub`,this.beat>0?`Your friend scored ${n5(this.beat)} here. Beat it`:e?`Your friend's waves`:`Type your friend's code`,t);let n=Q(`div`,`digits`,``,t);n.setAttribute(`role`,`status`);let r=[0,1,2,3].map(()=>Q(`span`,``,``,n)),i=Q(`div`,`nav`,``,t),a=$(``,()=>{this.digits.length<4?(n.classList.remove(`miss`),n.offsetWidth,n.classList.add(`miss`)):(this.act.click(),this.act.code(Number(this.digits),this.codeMode))},i,`primary`,`surf`),o=$(``,()=>{this.act.click(),this.swapCodeMode()},i,`b-class`,`clock`);$(`Back (Esc)`,()=>{this.act.click(),this.act.title()},i,`b-plain`,`back`);let s=Q(`p`,`foot`,``,t);this.drawCode=()=>{let e=this.digits.length===4,t=this.codeMode===`class`;r.forEach((e,t)=>{e.textContent=this.digits[t]??``,e.className=t===this.digits.length?`next`:``}),n.setAttribute(`aria-label`,`Code ${[...this.digits].join(` `)||`empty`}`),t5(a,e?`Ride these waves (Enter)`:`Type four digits`),t5(o,t?`${c5} (C to change)`:`Three minutes (C to change)`),o.setAttribute(`aria-description`,`Switches between Class Mode and three minutes`);let i=e?this.act.bestOn(Number(this.digits),this.codeMode):0;s.textContent=i>0?`Your best on ${this.digits}: ${n5(i)}`:`Same code, same waves. The code is on the results screen.`},this.drawCode(),this.focusFirst()}swapCodeMode(){this.codeMode=this.codeMode===`class`?`full`:`class`,this.drawCode()}typeDigit(e){this.digits.length<4&&(this.digits+=e),this.drawCode()}eraseDigit(){this.digits=this.digits.slice(0,-1),this.drawCode()}numberPad(){let e=Q(`div`,`numpad touch-only`,``,this.root);e.setAttribute(`role`,`group`),e.setAttribute(`aria-label`,`Number pad`);for(let t of[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,``,`0`,`⌫`]){if(!t){Q(`span`,``,``,e);continue}let n=$(t,()=>{this.act.click(),t===`⌫`?this.eraseDigit():this.typeDigit(t)},e);t===`⌫`&&n.setAttribute(`aria-label`,`Delete`)}}typeCode(e){if(e.ctrlKey||e.metaKey||e.altKey)return!1;let t=/^(?:Digit|Numpad)(\d)$/.exec(e.code)?.[1];if(t!==void 0)e.repeat||this.typeDigit(t);else if(e.code===`Backspace`)this.eraseDigit();else return!1;return!0}lessons(e){let t=Q(`div`,`panel`,``,this.open(`lessons`)),n=Ty.filter(t=>!e.includes(t.id));Q(`h2`,``,l5,t);let r=Q(`div`,`lesson-list`,``,t);Ty.forEach((t,i)=>{let a=e.includes(t.id),o=$(`${t.name} (${i+1})`,()=>{this.act.click(),this.act.lesson(t.id)},r,t===(n[0]??Ty[0])?`primary`:``);Q(`small`,``,t.goal,o),a&&Q(`i`,`tick`,`✓`,o).setAttribute(`aria-label`,`done`)});let i=Q(`div`,`nav inline`,``,t);$(`Back (Esc)`,()=>{this.act.click(),this.act.title()},i,`b-plain`,`back`),$(`Device report`,()=>{this.act.click(),this.fromSettings=!1,this.act.measure()},i,`b-plain`),this.focusFirst()}report(e){let t=Q(`div`,`panel`,``,this.open(`report`));Q(`h2`,``,`Device report`,t),Q(`p`,`feedback`,`Nothing has been sent. Copy this line to tell somebody how the game runs here.`,t),this.share=e,Q(`code`,``,e,Q(`div`,`share`,``,t));let n=Q(`div`,`nav inline`,``,t);this.copyButton=$(`Copy (C)`,()=>void this.copyShare(),n,`primary`),$(`Measure again`,()=>{this.act.click(),this.act.measure()},n),$(`Back (Esc)`,()=>{this.act.click(),this.leaveReport()},n),this.focusFirst()}leaveReport(){this.fromSettings?this.act.title():this.act.learn()}lesson(e){let{lesson:t,passed:n}=e,r=Ty[Ty.indexOf(t)+1],i=Q(`div`,`panel small`,``,this.open(`lesson`));e5(wx(n?`cheer`:`phew`),`mascot`,i),Q(`h2`,``,n?`${t.name}: got it`:`${t.name}: not yet`,i),Q(`p`,`feedback`,e.verdict,i).setAttribute(`role`,`status`);let a=Q(`div`,`nav`,``,i),o=e=>()=>{this.act.click(),this.act.lesson(e)},s=(e=``)=>{$(n?`Do it again`:`Try again (Enter)`,o(t.id),a,e)},c=(e=``)=>{let t=e?` (Enter)`:``;r?$(`Next: ${r.name}${t}`,o(r.id),a,e):$(`${c5}${t}`,()=>{this.act.click(),this.act.quick()},a,e)};n?(c(`primary`),s()):(s(`primary`),c()),$(`All lessons (R)`,()=>{this.act.click(),this.act.learn()},a,`b-plain`),this.focusFirst()}pause(e,t=!1){let n=Q(`div`,`panel small`,``,this.open(`pause`));e5(wx(`grin`),`mascot`,n),Q(`h2`,``,`Paused`,n);let r=Q(`div`,`nav`,``,n);$(`Keep surfing`,()=>{this.act.click(),this.act.resume()},r,`primary`,`surf`),$(`Settings and controls`,()=>{this.act.click(),this.settings(e,`pause`,t)},r,`b-plain`,`sliders`),t?$(`All lessons`,()=>{this.act.click(),this.act.learn()},r,`b-learn`,`ring`):$(`Next wave (hold R)`,()=>{this.act.click(),this.act.skip()},r,`b-learn`,`skip`),this.soundButton(r),$(`Leave for the title`,()=>{this.act.click(),this.act.title()},r,`b-plain`,`back`),this.focusFirst()}settings(e,t,n=!1){this.back=t,this.inLesson=n,f7(this.open(`settings`),e.settings,()=>this.act.tier(),this.act.touch(),()=>this.act.settingsChanged(),()=>{this.act.click(),this.closeSettings(e)},e.lessons.length>0?()=>{this.act.click(),this.act.resetLessons()}:null,e.sessions.length>0?{count:e.sessions.length,copy:(t,n)=>{this.act.click(),this.copy(e.sessions.join(`
`),t,n)}}:null,t===`title`?()=>{this.act.click(),this.fromSettings=!0,this.act.measure()}:null),this.focusFirst()}closeSettings(e){this.back===`pause`?this.pause(e,this.inLesson):this.act.title()}onboarding(){d7(this.open(`onboarding`),this.act.touch(),()=>{this.act.click(),this.act.onboarded()},()=>{this.act.click(),this.act.lesson(Ty[0].id)}),this.focusFirst()}results(e,t,n,r){let i=e.total,a=a4(i,e.mode),o=Q(`div`,`panel results-panel`,``,this.open(`results`)),s=Q(`div`,`res-head`,``,o);e5(wx(a===`C`?`grin`:`cheer`),`mascot`,s);let c=Q(`div`,``,``,s);Q(`h2`,``,r.beat>0?i>r.beat?`You beat your friend by ${n5(i-r.beat)}`:i===r.beat?`Level with your friend`:`${n5(r.beat-i)} behind your friend`:t?`New personal best`:`${e.mode===`class`?c5:`Three minutes`}, ${r.day}`,c),this.countUp(Q(`div`,`res-total`,n5(i),c),i),Q(`p`,`hud-small`,`${e.mode===`class`?`Three waves`:`Best three waves`}${t?``:`. Personal best ${n5(n)}`}`,c);let l=e.mode===`full`?Math.floor(e.timeLeft):0;l>0&&Q(`p`,`hud-small early`,`All ${e.waves.length} waves done, ${l} s to spare`,c),Q(`div`,`grade g-${a}`,a,s);let u=o4(i,e.mode),d=Q(`div`,`next`,``,o);Q(`i`,``,``,Q(`div`,`next-bar`,``,d)).style.width=`${(u?.progress??1)*100}%`,Q(`span`,``,u?`${n5(u.missing)} more for ${u.grade===`A`||u.grade===`S`?`an`:`a`} ${u.grade}`:`Top grade`,d),Q(`p`,`tip`,`Next time: ${h7(c7(e),this.act.touch())}.`,o);let f=[...e.results.keys()].sort((t,n)=>e.results[n].score-e.results[t].score).slice(0,3),p=Math.max(1,...e.results.map(e=>e.score)),m=Q(`ol`,`waves`,``,o);e.results.forEach((e,t)=>{let n=Q(`li`,f.includes(t)?`counted`:``,``,m);n.style.setProperty(`--i`,String(t)),Q(`span`,`n`,String(t+1),n);let r=Q(`span`,`b`,``,n);Q(`i`,``,``,r).style.width=`${e.score/p*100}%`,Q(`span`,`s`,n5(e.score),n),Q(`span`,`gr`,e.grade,n)});let h=Q(`dl`,`stats`,``,o),g=(e,t)=>{let n=Q(`div`,``,``,h);Q(`dt`,``,e,n),Q(`dd`,``,t,n)};g(`Best wave`,n5(p)),g(`Top speed`,`${Math.round(e.topSpeed*3.6)} km/h`),g(`Longest barrel`,`${e.longestBarrel.toFixed(1)} s`),g(`Biggest air`,`${e.biggestAir.toFixed(1)} s`);let _=p7(i,a,e.mode,r.day,r.code);this.share=`${_} ${r.link}`;let v=Q(`div`,`share`,``,o),y=Q(`div`,`wave-code`,``,v);Q(`span`,``,`Wave code`,y),Q(`b`,``,r.code,y),r.best>0&&Q(`span`,``,`Best here ${n5(r.best)}`,y);let b=g7(e),x=$(`Copy session line`,()=>{this.act.click(),this.copy(b,x,v)},y,`quiet`);Q(`code`,``,_,v);let S=Q(`div`,`nav inline`,``,o);$(`Go again (Enter)`,()=>{this.act.click(),this.act.again()},S,`primary`,`again`),this.copyButton=$(`Copy score (C)`,()=>void this.copyShare(),S,`b-class`,`copy`),$(`Title (R)`,()=>{this.act.click(),this.act.title()},S,`b-plain`,`back`),this.focusFirst()}countUp(e,t){if(t<100||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let n=performance.now(),r=()=>{let i=Math.min(1,(performance.now()-n)/900);e.textContent=n5(t*(1-(1-i)**3)),i<1&&e.isConnected&&requestAnimationFrame(r)};e.setAttribute(`aria-label`,n5(t)),requestAnimationFrame(r)}async copyShare(){let e=this.copyButton,t=this.root.querySelector(`.share`);(this.screen===`results`||this.screen===`report`)&&e&&t&&await this.copy(this.share,e,t)}async copy(e,t,n){try{await navigator.clipboard.writeText(e),t.textContent=`Copied`;return}catch{}let r=n.querySelector(`textarea`);r||(r=Q(`textarea`,``,``,n),r.readOnly=!0,r.setAttribute(`aria-label`,`Result to copy`)),r.rows=Math.min(6,e.split(`
`).length),r.value=e,r.focus(),r.select();let i=!1;try{i=document.execCommand(`copy`)}catch{}i?(r.remove(),t.textContent=`Copied`,this.focusFirst()):t.textContent=this.act.touch()?`Hold the text to copy`:`Press Ctrl+C`}},b7={climb:{side:0,action:`right`,label:{ride:`Climb`,paddle:``,air:`Spin`},icon:`up`},drop:{side:0,action:`left`,label:{ride:`Drop`,paddle:``,air:`Unspin`},icon:`down`},slow:{side:0,action:`stall`,label:{ride:`Slow`,paddle:``,air:``},icon:`slow`},launch:{side:1,action:`jump`,label:{ride:`Launch`,paddle:`Stand up`,air:``},icon:`launch`},tuck:{side:1,action:`tuck`,label:{ride:`Tuck`,paddle:``,air:`Grab`},icon:`tube`},pump:{side:1,action:`pump`,air:`spinRight`,label:{ride:`Pump`,paddle:`Paddle`,air:`Flip`},icon:`pump`}},x7=Object.keys(b7),S7={paddle:`pump`,takeoff:`launch`,drop:`drop`,pump:`pump`,climb:`climb`,launch:`launch`,slow:`slow`,tuck:`tuck`,barrelUp:`climb`,barrelDown:`drop`,run:`pump`,exit:`climb`,fallBack:`slow`,deeper:`slow`,ease:`slow`};function C7(e,t,n,r=1.75){let i=-1,a=r;for(let r=0;r<e.length;r++){let o=e[r];if(!o)continue;let s=Math.hypot(t-o.x,n-o.y)/o.r;s<a&&(a=s,i=r)}return i}var w7=(e,t)=>e&&t>0,T7=class{constructor(e,t,r,i){n(this,`root`,void 0),n(this,`input`,void 0),n(this,`nodes`,{}),n(this,`labels`,{}),n(this,`spots`,x7.map(()=>null)),n(this,`stale`,!0),n(this,`context`,`ride`),n(this,`cue`,null),n(this,`shown`,!1),n(this,`fingers`,new Map),this.input=t,this.root=Q(`div`,`touch`,``,e);let a=[Q(`div`,`thumb left`,``,this.root),Q(`div`,`thumb right`,``,this.root)];for(let e of x7){let t=b7[e],n=Q(`div`,`tb ${e}`,``,a[t.side]);e5(Cx[t.icon],`icon`,n),this.nodes[e]=n,this.labels[e]=Q(`span`,``,t.label.ride,n),n.dataset.action=t.action}for(let e of a){e.addEventListener(`touchstart`,e=>{e.cancelable&&e.preventDefault()},{passive:!1}),e.addEventListener(`pointerdown`,t=>{t.preventDefault();try{e.setPointerCapture(t.pointerId)}catch{}this.move(t.pointerId,t.clientX,t.clientY,+(e===a[1]))}),e.addEventListener(`pointermove`,t=>{this.fingers.has(t.pointerId)&&this.move(t.pointerId,t.clientX,t.clientY,+(e===a[1]))});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>this.lift(e.pointerId))}let o=Q(`div`,`touch-top`,``,this.root),s=(e,t,n)=>{let r=Q(`button`,e,``,o);r.type=`button`,r.setAttribute(`aria-label`,t),r.tabIndex=-1,r.addEventListener(`click`,n)};s(`tt pause-b`,`Pause`,r),s(`tt mute-b`,`Sound on or off`,i),window.addEventListener(`resize`,()=>{this.stale=!0})}measure(){this.stale=!1,x7.forEach((e,t)=>{let n=this.nodes[e].getBoundingClientRect();this.spots[t]=n.width>0?{x:n.left+n.width/2,y:n.top+n.height/2,r:n.width/2}:null})}move(e,t,n,r){this.stale&&this.measure();let i=C7(this.spots,t,n),a=i>=0&&b7[x7[i]].side===r?i:-1,o=this.fingers.get(e)??-1;if(this.fingers.has(e)&&(a===o||a<0)||(this.fingers.set(e,a),a<0))return;let s=b7[x7[a]];this.input.hold(e,this.context===`air`&&s.air?s.air:s.action),this.paint()}lift(e){this.fingers.delete(e)&&(this.input.hold(e,null),this.paint())}paint(){let e=new Set(this.fingers.values());x7.forEach((t,n)=>this.nodes[t].classList.toggle(`down`,e.has(n)))}release(){for(let e of[...this.fingers.keys()])this.lift(e)}show(e){e!==this.shown&&(this.shown=e,this.stale=!0,this.root.classList.toggle(`on`,e),e||this.release())}setMuted(e){this.root.classList.toggle(`muted`,e)}update(e,t){if(!this.shown)return;let n=e===`PADDLE`?`paddle`:e===`AIR`?`air`:`ride`;if(n!==this.context){this.context=n;for(let e of x7){let t=b7[e].label[n];t&&(this.labels[e].textContent=t),this.nodes[e].classList.toggle(`idle`,!t)}}t!==this.cue&&(this.cue&&this.nodes[S7[this.cue]].classList.remove(`now`),t&&t!==`ease`&&this.nodes[S7[t]].classList.add(`now`),this.cue=t)}},E7=28;function e9(e){let t=e=>e instanceof Element&&e.closest(`.panel`)!==null,n=e=>e instanceof Element&&e.closest(`.share, input, select, textarea`)!==null,r=e=>{e.cancelable&&e.preventDefault()};for(let t of[`gesturestart`,`gesturechange`,`gestureend`])e.addEventListener(t,r,{passive:!1});e.addEventListener(`touchmove`,e=>{(e.touches.length>1||!t(e.target))&&r(e)},{passive:!1}),e.addEventListener(`touchstart`,e=>{let t=e.touches[0]?.clientX??99;(t<E7||t>window.innerWidth-E7)&&!(e.target instanceof Element&&e.target.closest(`button, .panel`))&&r(e)},{passive:!1}),e.addEventListener(`dblclick`,r),e.addEventListener(`contextmenu`,e=>{n(e.target)||r(e)})}var t9=document.querySelector(`meta[name=bombora-build]`)?.content??``,n9=class{constructor(){n(this,`params`,new URLSearchParams(location.search)),n(this,`ui`,document.getElementById(`ui`)),n(this,`canvas`,document.getElementById(`view`)),n(this,`save`,new s2),n(this,`session`,new o3),n(this,`input`,new te),n(this,`audio`,new y),n(this,`autopilot`,new x2),n(this,`rig`,new S2),n(this,`renderer`,void 0),n(this,`world`,null),n(this,`dyn`,void 0),n(this,`loop`,new re((e,t)=>this.frame(e,t))),n(this,`hud`,new s7(this.ui)),n(this,`dip`,Q(`div`,`dip`,``,this.ui)),n(this,`under`,Q(`div`,`under`,``,this.ui)),n(this,`touch`,new T7(this.ui,this.input,()=>this.pauseGame(),()=>this.toggleSound())),n(this,`lastInput`,w7(matchMedia(`(pointer: coarse)`).matches,navigator.maxTouchPoints)?`touch`:`keys`),n(this,`inputMode`,null),n(this,`menu`,void 0),n(this,`perf`,Q(`pre`,`perf`,``,this.ui)),n(this,`toast`,Q(`div`,`toast`,``,this.ui)),n(this,`toastTimer`,0),n(this,`cover`,Q(`div`,`cover`,``,this.ui)),n(this,`tier`,`low`),n(this,`autoTier`,`low`),n(this,`guess`,`low`),n(this,`benchMs`,0),n(this,`antialias`,!1),n(this,`acc`,0),n(this,`statT`,0),n(this,`audioT`,0),n(this,`autoplay`,this.params.get(`autoplay`)===`1`),n(this,`daily`,null),n(this,`kind`,null),n(this,`friendSeed`,null),n(this,`challenge`,xy(this.params)),n(this,`urlQuality`,g(this.params.get(`quality`))),n(this,`urlMute`,this.params.get(`mute`)===`1`),n(this,`savedQuality`,this.save.data.settings.quality),n(this,`measuring`,!1),n(this,`lost`,!1),n(this,`hidden`,!1),n(this,`portrait`,!1),n(this,`wasPlaying`,!1),n(this,`lastCut`,0),n(this,`wave`,0),n(this,`lastState`,`LOADING`),n(this,`times`,null),n(this,`gpuLag`,null),n(this,`motion`,matchMedia(`(prefers-reduced-motion: reduce)`)),n(this,`lastUnder`,0),n(this,`onStep`,null),n(this,`pendingSeed`,1),n(this,`tour`,new a),n(this,`ridden`,!1),n(this,`held`,i(this.params.get(`place`))),n(this,`place`,this.held>=0?this.held:this.tour.next()),n(this,`layout`,this.held>=0?7:Math.floor(Math.random()*1e6)),this.session.state=`LOADING`,this.menu=new y7(this.ui,{start:()=>this.begin(null),daily:()=>this.begin(`daily`),quick:()=>this.begin(`class`),resume:()=>this.resume(),skip:()=>{this.resume(),this.session.skipWave()},again:()=>this.begin(this.kind,this.friendSeed),code:(e,t)=>this.begin(t===`class`?`class`:null,e),bestOn:(e,t)=>this.save.bestOn(e,t,this.setOf(e,t)),title:()=>this.toTitle(),settingsChanged:()=>this.applySettings(),tier:()=>this.autoTier,click:()=>this.audio.click(),touch:()=>this.inputMode===`touch`,toggleSound:()=>this.toggleSound(),muted:()=>this.save.data.settings.muted||this.urlMute,place:()=>r[this.place],nextPlace:()=>this.travel(!0),canInstall:()=>C(navigator)&&!w(),noHomeCard:()=>{this.save.data.noHomeCard=!0,this.save.write()},resetLessons:()=>this.save.resetLessons(),learn:()=>this.learn(),measure:()=>void this.measure(),lesson:e=>this.startLesson(e),onboarded:()=>{this.save.data.onboarded=!0,this.save.write(),this.launch()}})}boot(){let e=this.urlQuality??this.savedQuality,t=T(navigator,16384,``),n=e===`auto`?m(t):e;this.antialias=p[n].post===`none`;try{this.renderer=new ev(this.canvas,this.antialias)}catch{this.showCover(`The graphics context could not start`,`Bring this tab to the front and reload.`);return}let r=T(navigator,this.renderer.maxTextureSize,this.renderer.name);this.guess=this.autoTier=m(r),this.renderer.onLost=()=>this.onContextLost(),this.renderer.onRestored=()=>this.onContextRestored();let i=e;i===`auto`&&(this.benchMs=this.startupBenchmark(this.guess),this.autoTier=h(this.guess,this.benchMs)),this.setTier(i===`auto`?this.autoTier:i),this.input.attach(window),this.input.onAny=()=>{this.hidden||this.audio.unlock()},this.input.onMode=e=>{this.lastInput=e,this.applyInputMode()},e9(document),this.input.onPress=e=>{e===`mute`?this.toggleSound():e===`perf`?this.togglePerf():e===`pause`?this.onEscape():e===`confirm`?this.onConfirm():e===`class`&&this.menu.screen===`title`?this.begin(`class`):e===`class`&&this.menu.screen===`code`?this.menu.swapCodeMode():e===`code`&&this.menu.screen===`title`?this.menu.code():e===`beach`&&this.menu.screen===`title`?this.menu.nextPlace():e===`learn`&&this.menu.screen===`title`?this.learn():e===`learn`&&this.menu.screen===`onboarding`?this.startLesson(`pump`):e===`class`&&(this.menu.screen===`results`||this.menu.screen===`report`)?this.menu.copyShare():e===`reset`&&this.menu.screen===`lesson`?this.learn():e===`reset`&&this.menu.screen===`results`&&this.toTitle()},window.addEventListener(`resize`,()=>this.resize()),window.visualViewport?.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`blur`,()=>this.pauseGame()),document.addEventListener(`visibilitychange`,()=>this.setHidden(document.hidden)),window.addEventListener(`pagehide`,()=>this.setHidden(!0)),window.addEventListener(`pageshow`,()=>this.setHidden(document.hidden)),this.motion.addEventListener(`change`,()=>this.applySettings());let a=this.params.get(`debug`)===`1`;(a||this.params.get(`stats`)===`1`)&&this.perf.classList.add(`on`),a&&console.info(`tier ${this.tier}, guess ${this.guess}, benchmark ${this.benchMs.toFixed(2)} ms, ${this.renderer.name}`),this.dress(),this.applySettings(!1),this.resize(),this.canvas.addEventListener(`pointerdown`,()=>this.canvas.focus({preventScroll:!0})),this.params.get(`skipTitle`)===`1`||this.params.get(`bench`)===`1`||this.autoplay?(this.kind=this.params.get(`mode`)===`class`?`class`:null,this.pendingSeed=this.pickSeed(),this.launch()):(this.toTitle(),this.challenge&&this.menu.code(this.challenge)),this.loop.start()}toggleSound(){let e=this.save.data.settings;e.muted=!(e.muted||this.urlMute),this.urlMute=!1,this.applySettings(),this.menu.soundChanged(),this.say(e.muted?`Sound off`:`Sound on`)}applyInputMode(){let e=this.save.data.settings.touch,t=e===`on`?`touch`:e===`off`?`keys`:this.lastInput;t!==this.inputMode&&(this.inputMode=t,document.documentElement.dataset.input=t,this.hud.setTouch(t===`touch`),this.showTouch())}showTouch(){this.touch.show(this.inputMode===`touch`&&this.session.playing)}get reduced(){let e=this.save.data.settings.reducedMotion;return e===`on`||e===`auto`&&this.motion.matches}startupBenchmark(e){let t=performance.now(),n=this.renderer.gl,r=n.getContext(),i=new Uint8Array(4);this.renderer.applyTier(p[e]),n.setPixelRatio(1),n.setSize(320,200,!1);let a=new yx(n,e,new S2);a.setSize(n);let o=new o3;o.step(),a.update(o,1,0,!0),a.render(n),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,i);let s=0,c=performance.now();for(;s<30&&performance.now()-t<950;)o.step(),a.update(o,1,d4,!0),a.render(n),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,i),s++;let l=s>0?(performance.now()-c)/s:performance.now()-t;return a.dispose(),l}setTier(e){this.tier=e;let t=p[e];this.world?.dispose(),this.world=null,this.renderer.applyTier(t),this.dyn=new v(t),this.loop.fpsCap=t.fpsCap,this.world=new yx(this.renderer.gl,e,this.rig,this.place,this.layout),document.documentElement.dataset.tier=e,this.resize()}applySettings(e=!0){let t=this.save.data.settings;if(this.audio.setVolumes(t.sfx,t.music,t.muted||this.urlMute),this.session.reducedMotion=this.reduced,this.touch.setMuted(t.muted||this.urlMute),this.applyInputMode(),e){this.save.write(),t.quality!==this.savedQuality&&(this.savedQuality=t.quality,this.urlQuality=null);let e=this.urlQuality??t.quality,n=e===`auto`?this.autoTier:e;n!==this.tier&&(this.lost?this.tier=n:this.setTier(n))}}resize(){this.renderer.resize(p[this.tier],this.dyn.scale),this.world?.setSize(this.renderer.gl);let e=window.innerHeight>window.innerWidth;e!==this.portrait&&(this.portrait=e,e?(this.pauseGame(),this.showCover(`Turn to landscape`,`BOMBORA needs the wide view of the wave. If nothing turns, switch off the rotation lock.`)):this.lost||this.hideCover())}get idle(){return this.menu.screen===`title`&&!this.measuring}travel(e=!1){if(this.held>=0&&!e)return;this.held=-1;let t=this.place;do this.place=this.tour.next();while(this.place===t);this.layout=Math.floor(Math.random()*1e6),this.lost||this.world?.arrive(this.renderer.gl,this.place,this.layout),this.dress()}greet(){let e=r[this.place],t=this.session.spec.kind;t?this.hud.place(C5[t][0],C5[t][1]):this.hud.place(e.name,e.line)}dress(){let e=r[this.place],t=document.documentElement.style;t.setProperty(`--accent`,e.accent),t.setProperty(`--accent2`,e.accent2),document.documentElement.dataset.place=e.id}pickSeed(){return sv(this.params.get(`seed`))??Math.floor(Math.random()*1e4)}begin(e,t=null){if(this.portrait||this.lost)return;let n=this.session.state===`RESULTS`;this.kind=e,this.friendSeed=t;let r=new Date;this.daily=e===`daily`||e===null&&t===ov(r)?rv(r):null,this.pendingSeed=t===null?e===`daily`?ov(r):e===`class`?sv(this.params.get(`seed`))??ov(r):n?Math.floor(Math.random()*iv):this.pickSeed():t,this.save.data.onboarded?this.launch():this.menu.onboarding()}launch(){this.startRun(this.pendingSeed,this.kind===`class`?`class`:`full`)}setOf(e,t){let n=this.challenge;return n&&n.seed===e&&n.mode===t?n.set:2}startRun(e,t=`full`){this.input.clear(),this.menu.hide(),this.session.reducedMotion=this.reduced,this.session.start(e,t,this.setOf(e,t)),this.ridden&&this.travel(),this.ridden=!0,this.wave=0,this.enterWater(),this.greet()}startLesson(e,t=1+Math.floor(Math.random()*12)){this.portrait||this.lost||(this.menu.screen===`onboarding`&&(this.save.data.onboarded=!0,this.save.write()),this.input.clear(),this.menu.hide(),this.session.reducedMotion=this.reduced,this.session.startLesson(e,t),this.enterWater())}learn(){this.toTitle(),this.menu.lessons(this.save.data.lessons)}async measure(){if(this.portrait||this.lost)return;let e=async()=>{this.startRun(4,`class`),this.say(`Measuring for 10 seconds`);let e=await this.bench(10,()=>this.measuring);return this.measuring?e:null};this.measuring=!0;let t=await e(),n;if(t&&!t.pacing.ok&&x(navigator)&&this.dyn.drop()&&(n={scale:t.scale,pacing:t.pacing},this.resize(),t=await e()),!t)return;this.measuring=!1;let r=await ie(t9),i=w();this.toTitle(),this.menu.report(O(navigator,{build:t9,tier:t.tier,renderer:t.renderer,width:screen.width,height:screen.height,ratio:devicePixelRatio,drawn:`${t.width}x${t.height}`,scale:t.scale,avgMs:t.avgMs,pacing:t.pacing,gpuLag:t.gpuLag,before:n,seconds:10,savedCopy:r,standalone:i}))}enterWater(){this.acc=0,this.loop.resetClock(),this.hud.show(!0),this.showTouch(),this.canvas.focus({preventScroll:!0})}say(e){this.toast.textContent=e,this.toast.classList.add(`on`),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast.classList.remove(`on`),1200)}toTitle(){this.session.toTitle(),this.hud.show(!1),this.showTouch();let e=new Date;this.menu.title(this.save.data,this.save.data.daily[rv(e)]??0,e.toLocaleDateString(`en-US`,{month:`long`,day:`numeric`}))}pauseGame(){this.measuring?(this.measuring=this.autoplay=!1,this.input.clear(),this.menu.leaveReport()):this.session.playing&&(this.session.pause(),this.touch.release(),this.input.clear(),this.showTouch(),this.menu.pause(this.save.data,this.session.lesson!==null))}resume(){this.portrait||this.lost||(this.menu.hide(),this.input.clear(),this.session.resume(),this.showTouch(),this.acc=0,this.loop.resetClock(),this.canvas.focus({preventScroll:!0}))}onEscape(){this.menu.screen===`settings`?this.menu.closeSettings(this.save.data):this.menu.screen===`code`||this.menu.screen===`lessons`?this.toTitle():this.menu.screen===`lesson`?this.learn():this.menu.screen===`report`?this.menu.leaveReport():this.session.state===`PAUSED`?this.resume():this.pauseGame()}onConfirm(){switch(this.menu.screen){case`title`:this.begin(null);break;case`results`:this.begin(this.kind,this.friendSeed);break;case`pause`:this.resume();break;case`onboarding`:this.save.data.onboarded=!0,this.save.write(),this.launch()}}get waves(){let e=new Date,{seed:t,mode:n,waveSet:r}=this.session,i=t===ov(e)?`Daily`:e.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`}),a=this.challenge,o=a&&a.seed===t&&a.mode===n?a.beat:0;return{day:i,code:av(t),best:this.save.bestOn(t,n,r),link:by(location.origin+location.pathname,t,n,this.session.total,r),beat:o}}get autopiloted(){return this.save.data.settings.assist||this.params.get(`autoplay`)===`1`}get bestScore(){return this.session.mode===`class`?this.save.data.classBest:this.save.data.best}finish(){let e=this.session.lesson;if(e){e.passed&&!this.autopiloted&&this.save.passed(e.lesson.id),this.hud.show(!1),this.showTouch(),this.menu.lesson(e);return}let t=this.waves,n=this.session,r=n.total,i=!this.autopiloted&&this.save.record(r,a4(r,n.mode),n.seed,this.daily,n.mode,n.waveSet);this.autopiloted||this.save.noteSession(g7(n)),this.hud.show(!1),this.showTouch(),this.menu.results(n,i,this.bestScore,t)}stepOnce(){let e=this.session;this.autoplay||this.save.data.settings.assist?this.autopilot.update(e,e.input):this.input.writeTo(e.input);let t=e.state;e.step(),t!==`AIR`&&e.state===`AIR`&&this.audio.launch();for(let t of e.events)this.hud.callout(t),this.audio.event(t.type,e.score.combo),this.world?.event(t.type,e.score.combo);this.onStep?.(e),e.events.length=0,e.state===`RESULTS`&&this.lastState!==`RESULTS`&&this.finish(),this.lastState=e.state}advance(e){let t=this.session;if(t.state!==`PAUSED`)for(this.acc+=e*t.timeScale;this.acc>=d4;)this.acc-=d4,this.stepOnce()}draw(e){let t=this.session;if(this.world){if(t.cuts!==this.lastCut){if(this.lastCut=t.cuts,t.playing&&t.waveIndex>0&&t.waveIndex!==this.wave&&!t.lesson){let e=t.mode===`class`||t.waveIndex%2==0;e&&this.travel(),(e||t.spec.kind)&&this.greet()}this.wave=t.waveIndex,this.dip.classList.remove(`go`),this.dip.offsetWidth,this.dip.classList.add(`go`)}this.world.update(t,this.acc/d4,t.state===`PAUSED`?0:e*t.timeScale,this.reduced),Math.abs(this.rig.underwater-this.lastUnder)>.02&&(this.lastUnder=this.rig.underwater,this.under.style.opacity=String(this.lastUnder)),this.world.render(this.renderer.gl),t.playing&&(this.hud.update(t,this.world.rider),this.touch.update(t.state,t.cue))}}frame(e,t){this.lost||this.portrait||(this.advance(e),this.draw(e),this.times?(this.times.push(t),this.gpuLag?.frame(this.renderer.gl.getContext())):t<1e3&&this.dyn.sample(t)&&this.resize(),this.statT+=t,this.audioT+=t,this.audioT>80&&(this.audioT=0,this.audio.update(this.session,this.world?.cheer??0)),this.statT>500&&(this.statT=0,this.perf.classList.contains(`on`)&&this.updatePerf()))}get textureMB(){return this.world?.textureMB(this.antialias)??0}togglePerf(){this.perf.classList.toggle(`on`),this.updatePerf()}updatePerf(){let e=this.renderer.gl.info,t=p[this.tier].budget;this.perf.textContent=`${this.tier}  scale ${this.dyn.scale.toFixed(2)}  ${this.canvas.width}x${this.canvas.height}
p95 ${this.dyn.p95.toFixed(1)} ms  target ${(1e3/p[this.tier].fps).toFixed(1)}
calls ${e.render.calls} / ${t.calls}
tris ${(e.render.triangles/1e3).toFixed(1)}k / ${t.triangles/1e3}k
tex ${this.textureMB.toFixed(1)} / ${t.textureMB} MB (${e.memory.textures})
geo ${e.memory.geometries}`}setHidden(e){e!==this.hidden&&(this.hidden=e,this.input.clear(),e?(this.pauseGame(),this.loop.stop(),this.audio.suspend()):(this.dyn.clear(),this.loop.resetClock(),this.lost||this.loop.start(),this.audio.resume()))}onContextLost(){this.measuring&&this.pauseGame(),this.lost=!0,this.wasPlaying=this.session.playing,this.session.pause(),this.touch.release(),this.input.clear(),this.loop.stop(),this.audio.suspend(),this.world?.dispose(),this.world=null,this.showCover(`Graphics paused`,`The browser took the GPU back. Restoring the ocean.`)}onContextRestored(){this.lost=!1,this.setTier(this.tier),this.hideCover(),this.dyn.clear(),this.wasPlaying&&(this.session.resume(),this.showTouch()),this.loop.resetClock(),this.hidden||(this.loop.start(),this.audio.resume())}showCover(e,t){this.cover.replaceChildren(),Q(`h2`,``,e,this.cover),Q(`p`,``,t,this.cover),this.cover.classList.add(`on`)}hideCover(){this.cover.classList.remove(`on`)}report(e){let t=this.renderer.gl.info,n=[...e].sort((e,t)=>e-t);return{tier:this.tier,frames:e.length,avgMs:e.reduce((e,t)=>e+t,0)/Math.max(1,e.length),p95Ms:n[Math.min(n.length-1,Math.floor(n.length*.95))]??0,calls:t.render.calls,triangles:t.render.triangles,textureMB:this.textureMB,textures:t.memory.textures,geometries:t.memory.geometries,width:this.canvas.width,height:this.canvas.height,scale:this.dyn.scale,renderer:this.renderer.name,pacing:se(e,1e3/p[this.tier].fps),gpuLag:0}}async bench(e=10,t=()=>!0){let n=this.autoplay;this.autoplay=!0,this.session.playing||this.startRun(sv(this.params.get(`seed`))??1),this.times=[],this.gpuLag=this.measuring?new ce:null;let r=performance.now(),i=this.renderer.gl.info.render,a=0,o=0;for(;t()&&performance.now()-r<e*1e3;)await new Promise(e=>requestAnimationFrame(e)),a=Math.max(a,i.calls),o=Math.max(o,i.triangles);let s=this.report(this.times.slice(3));return s.calls=a,s.triangles=o,this.gpuLag&&!this.lost&&(s.gpuLag=this.gpuLag.end(this.renderer.gl.getContext())),this.gpuLag=null,this.times=null,this.autoplay=n,s}expose(){let e=this;window.__surf={getState:()=>e.session.state,startRun:(t=1,n)=>e.startRun(t,n),startLesson:(t,n)=>e.startLesson(t,n),getScore:()=>e.session.total,setQuality:t=>{e.urlQuality=null,e.save.data.settings.quality=t,e.applySettings()},getQuality:()=>({tier:e.tier,guess:e.guess,auto:e.autoTier,benchMs:e.benchMs,scale:e.dyn.scale}),debug:{loseContext:()=>e.renderer.loseContext(),restoreContext:()=>e.renderer.restoreContext(),bench:t=>e.bench(t),freeze:t=>{t?e.loop.stop():(e.loop.resetClock(),e.loop.start())},advance:(t,n)=>{for(let r=0;r<t*60&&(e.stepOnce(),r%2==0&&e.world?.update(e.session,1,d4*2,e.reduced),!(n&&e.session.state===n));r++);return e.acc=0,e.session.state},render:()=>{e.hud.settle(),e.lastCut=e.session.cuts,e.draw(0)},autoplay:t=>{e.autoplay=t},onStep:t=>{e.onStep=t},rider:t=>{e.world.showRider=t},info:()=>{let t=e.session,n=t.surfer;return{state:t.state,wave:t.waveIndex,t:t.wave.t,p:t.wave.p,r:n.r,face:n.face,speed:n.speed,heading:n.heading,time:t.time,clock:t.clock,audio:e.audio.state,running:e.loop.running,takeoffOpen:t.takeoffOpen,cue:t.cue,rider:{...e.world.rider}}},report:()=>e.report([]),place:(t,n=7)=>{e.held=e.place=Math.max(0,i(t)),e.layout=n;let r=performance.now();return e.world?.arrive(e.renderer.gl,e.place,n),e.dress(),performance.now()-r},where:()=>r[e.place].id}}}};if(!ae(location.search)){let e=new n9;e.expose(),e.boot(),function(e,t){if(!(`serviceWorker`in navigator))return;let n=navigator.serviceWorker,r=n.controller!==null,i=()=>{n.getRegistration(`./`).then(t=>t?.active?.postMessage(e)).catch(()=>{})};n.addEventListener(`controllerchange`,i),n.addEventListener(`message`,e=>{let n=e.data?.newer;if(r&&n&&t()){try{if(sessionStorage.getItem(oe)===n)return;sessionStorage.setItem(oe,n)}catch{return}location.reload()}});let a=()=>{i(),n.register(`./sw.js`,{scope:`./`,updateViaCache:`none`}).then(e=>e.update()).then(i).catch(()=>{})};document.readyState===`complete`?a():window.addEventListener(`load`,a,{once:!0})}(t9,()=>e.idle),new URLSearchParams(location.search).get(`bench`)===`1`&&e.bench(10).then(e=>{document.documentElement.dataset.bench=JSON.stringify(e)})}