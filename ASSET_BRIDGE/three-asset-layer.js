import * as THREE from './vendor/three.module.min.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';

const canvas=document.createElement('canvas');
canvas.id='assetLayer76';
canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:3';
window.ASSET_LAYER76={group:null,loaded:0,version:'three-0.180.0',rendererReady:false};
// The exported frontages have no matched lots or collision in the browser city.
// Keep their files available, but do not render them until placements are anchored.
const spots=[];
if(spots.length){
document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,preserveDrawingBuffer:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:false});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1));
renderer.setClearColor(0,0);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,600);
scene.add(new THREE.HemisphereLight(0xbfd9e6,0x26323d,1.8));
const sun=new THREE.DirectionalLight(0xffe0b0,2.2);sun.position.set(-80,120,60);scene.add(sun);
const loader=new GLTFLoader(),group=new THREE.Group();scene.add(group);
window.ASSET_LAYER76.group=group;window.ASSET_LAYER76.rendererReady=true;
for(const q of spots)loader.load('./ASSET_BRIDGE/'+q.file,g=>{g.scene.position.set(q.x,0,q.z);g.scene.scale.setScalar(q.s);g.scene.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;if(o.material)o.material.roughness=.86;}});group.add(g.scene);window.ASSET_LAYER76.loaded++;},undefined,e=>console.warn('GLB asset layer',q.file,e));
function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
function frame(){const state=window.ASSET_CAMERA76;if(state){camera.position.fromArray(state.eye);camera.lookAt(...state.target);camera.fov=state.fov||62;camera.updateProjectionMatrix();group.visible=window.ASSET_CAMERA76.enabled!==false&&window.ASSET_CAMERA76.quality!=='low'&&!!document.body.classList.contains('playing');renderer.render(scene,camera);}requestAnimationFrame(frame);}
frame();
}
