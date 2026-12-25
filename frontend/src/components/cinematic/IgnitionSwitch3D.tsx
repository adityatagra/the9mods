"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

type Profile = [number, number][];

// All cross-sections are actual surfaces of revolution. The second coordinate
// is axial depth. The assembled switch faces +Z, towards the camera.
const HOUSING: Profile = [
  [0,-.25],[.99,-.25],[1.045,-.225],[1.075,-.18],
  [1.075,.005],[1.06,.065],[1.025,.10],[.93,.10],
  [.93,-.10],[0,-.10],[0,-.25],
];
const BEZEL: Profile = [
  [.875,-.075],[1.018,-.075],[1.046,-.045],[1.049,.03],
  [1.043,.09],[1.029,.125],[1.005,.149],[.976,.16],
  [.931,.16],[.909,.145],[.889,.12],[.875,.085],[.875,-.075],
];
const GASKET: Profile = [
  [.785,-.045],[.882,-.045],[.894,.065],[.886,.103],
  [.869,.119],[.844,.12],[.826,.096],[.802,.085],
  [.785,.07],[.785,-.045],
];
const CAP: Profile = [
  [0,-.10],[.745,-.10],[.776,-.075],[.789,-.04],
  [.789,.037],[.782,.066],[.77,.089],[.747,.106],
  [.71,.116],[.65,.12],[0,.12],[0,-.10],
];

function Revolved({ profile, children }: { profile: Profile; children: ReactNode }) {
  const points = useMemo(() => profile.map(([r,z]) => new THREE.Vector2(r,z)), [profile]);
  return <mesh rotation={[Math.PI / 2,0,0]}><latheGeometry args={[points,128]} />{children}</mesh>;
}

function makeGrain() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const pixels = ctx.createImageData(512,512);
  // Deterministic, fine machining grain. This is a bump texture, not painted highlights.
  let seed = 92731;
  const random = () => { seed = (Math.imul(seed,1664525)+1013904223) >>> 0; return seed/4294967296; };
  for(let y=0;y<512;y++) {
    const band = (random()-.5)*24;
    for(let x=0;x<512;x++) {
      const i=(y*512+x)*4;
      const value=Math.round(128+band+(random()-.5)*10);
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=value;
      pixels.data[i+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  const texture=new THREE.CanvasTexture(canvas);
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.repeat.set(2,1);
  texture.anisotropy=4;
  return texture;
}

function makeLettering() {
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=1024;
  const ctx=canvas.getContext("2d")!;
  ctx.clearRect(0,0,1024,1024);
  ctx.textBaseline="middle";
  const write=(text:string,y:number,size:number,weight:number,tracking:number,color:string) => {
    ctx.font=`${weight} ${size}px Arial, sans-serif`;
    const width=[...text].reduce((total,ch)=>total+ctx.measureText(ch).width,0)+tracking*(text.length-1);
    let x=(1024-width)/2;
    ctx.fillStyle=color;
    ctx.shadowColor=color;
    ctx.shadowBlur=3;
    for(const ch of text) {
      ctx.fillText(ch,x,y);
      x+=ctx.measureText(ch).width+tracking;
    }
    ctx.shadowBlur=0;
  };
  write("ENGINE",342,88,500,18,"#e4e8ed");
  write("START",512,170,700,8,"#f4f5f7");
  write("STOP",674,92,500,17,"#ff3341");
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=4;
  return texture;
}

function SwitchAssembly({ pressed, hovered }: { pressed: boolean; hovered: boolean }) {
  const cap=useRef<THREE.Group>(null);
  const grain=useMemo(makeGrain,[]);
  const lettering=useMemo(makeLettering,[]);
  useEffect(()=>()=>{grain.dispose();lettering.dispose();},[grain,lettering]);

  useFrame((state,delta)=>{
    if(!cap.current)return;
    const target=pressed?-.055:0;
    const next=THREE.MathUtils.damp(cap.current.position.z,target,24,delta);
    if(Math.abs(next-target)>.0002){cap.current.position.z=next;state.invalidate();}
    else cap.current.position.z=target;
  });

  return <>
    <Environment resolution={256} frames={1} background={false}>
      <Lightformer form="rect" intensity={4.5} color="#fff5e9" position={[-2.6,2.8,3.5]} rotation={[0,Math.PI,0]} scale={[2.7,4,1]} />
      <Lightformer form="rect" intensity={2.5} color="#e7efff" position={[2.8,-.5,3]} rotation={[0,Math.PI,0]} scale={[1.1,4.8,1]} />
      <Lightformer form="rect" intensity={3.2} color="#ffffff" position={[0,3.2,1.5]} rotation={[Math.PI/2,0,0]} scale={[4,1.2,1]} />
      <Lightformer form="rect" intensity={1.6} color="#d9e4ff" position={[-.5,-2.8,1.2]} rotation={[-Math.PI/2,0,0]} scale={[3,.6,1]} />
    </Environment>
    <ambientLight intensity={.28} />
    <directionalLight position={[-3,4,5]} intensity={1.7} color="#fff7ed" />
    <directionalLight position={[3,-1,2]} intensity={.5} color="#c5d6ee" />

    <Revolved profile={HOUSING}>
      <meshStandardMaterial color="#202124" metalness={.25} roughness={.6} />
    </Revolved>
    <Revolved profile={BEZEL}>
      <meshStandardMaterial color="#c3c6cb" metalness={1} roughness={.22} bumpMap={grain} bumpScale={.003} envMapIntensity={1.25} />
    </Revolved>
    <Revolved profile={GASKET}>
      <meshStandardMaterial color="#0b0c0e" metalness={.12} roughness={.53} />
    </Revolved>
    {/* A narrow physical light guide recessed inside the stationary bezel. */}
    <mesh position={[0,0,.096]}>
      <torusGeometry args={[.838,.013,16,160]} />
      <meshStandardMaterial color="#ac0712" emissive="#ff091b" emissiveIntensity={hovered?2.7:1.7} roughness={.32} />
    </mesh>
    <group ref={cap}>
      <Revolved profile={CAP}>
        <meshStandardMaterial color="#41454a" metalness={.65} roughness={.42} bumpMap={grain} bumpScale={.004} envMapIntensity={.9} />
      </Revolved>
      <mesh position={[0,0,.1215]}>
        <planeGeometry args={[1.42,1.42]} />
        <meshBasicMaterial map={lettering} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  </>;
}

function FallbackFace() {
  return <div className="absolute inset-[9%] flex flex-col items-center justify-center gap-1 rounded-full border-[7px] border-zinc-500 bg-zinc-900 text-white" style={{boxShadow:"inset 0 0 0 3px #d81120"}}>
    <span className="text-xs tracking-widest">ENGINE</span><span className="text-2xl font-bold tracking-widest">START</span><span className="text-xs tracking-widest text-red-500">STOP</span>
  </div>;
}

class RenderBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?<FallbackFace/>:this.props.children;}
}

export default function IgnitionSwitch3D({disabled,onClick}:{disabled:boolean;onClick:()=>void|Promise<void>}) {
  const [pressed,setPressed]=useState(false);
  const [hovered,setHovered]=useState(false);
  return <div className="relative h-[232px] w-[232px] shrink-0 sm:h-[252px] sm:w-[252px]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(circle,rgba(130,5,15,.10) 32%,transparent 70%)"}} />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <RenderBoundary>
        <Canvas frameloop="demand" dpr={[1,2]} camera={{position:[.28,.20,5.25],fov:27,near:.1,far:30}} gl={{alpha:true,antialias:true,powerPreference:"low-power",toneMapping:THREE.ACESFilmicToneMapping,toneMappingExposure:1}} onCreated={({gl})=>gl.setClearColor(0x000000,0)} fallback={<FallbackFace/>}>
          <SwitchAssembly pressed={pressed&&!disabled} hovered={hovered&&!disabled}/>
        </Canvas>
      </RenderBoundary>
    </div>
    <button type="button" disabled={disabled} onClick={onClick} aria-label="Start engine and play cinematic" className="absolute inset-[8%] rounded-full outline-none enabled:cursor-pointer disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500" onPointerEnter={()=>setHovered(true)} onPointerLeave={()=>{setHovered(false);setPressed(false);}} onPointerDown={()=>setPressed(true)} onPointerUp={()=>setPressed(false)} onPointerCancel={()=>setPressed(false)} onBlur={()=>setPressed(false)} onKeyDown={e=>{if(e.key===' '||e.key==='Enter')setPressed(true);}} onKeyUp={()=>setPressed(false)}><span className="sr-only">Engine start stop</span></button>
  </div>;
}
