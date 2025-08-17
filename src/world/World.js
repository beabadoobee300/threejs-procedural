import { createCamera } from './components/camera.js';
import { createCube } from './components/cube.js';
import { createScene } from './components/scene.js';
import { createRenderer } from './systems/renderer.js';
import { createControls } from './systems/controls.js';
import { createMeshGroup } from './components/meshGroup.js';
import { Resizer } from './systems/Resizer.js';
import { createLights } from './components/lights.js';
import { Loop } from './systems/Loop.js';
import { loadBirds } from './components/birds/birds.js';
import { createAxesHelper, createGridHelper } from './components/helpers.js';
let camera;
let renderer;
let scene;
let loop;

class World {

    
    constructor(container){
    camera = createCamera();

    scene = createScene();
    renderer = createRenderer();
    loop = new Loop(camera,scene,renderer);


    container.append(renderer.domElement);
    const controls = createControls(camera, renderer.domElement);
    //controls.enableDamping = true;
    // const cube = createCube();
    loop.updatables.push(controls);
    // loop.updatables.push(cube);

    const {light, ambientLight} = createLights();

    const meshGroup = createMeshGroup();

    loop.updatables.push(controls,meshGroup);

    scene.add(meshGroup,light,ambientLight);

    scene.add(createAxesHelper(), createGridHelper());

    // controls.target.set(cube.position);
    const resizer = new Resizer(container, camera, renderer);
    // dont need because loop is fast enough 
    //resizer.onResize = () => {
    //     this.render();
    // };
  }

    render() {
    renderer.render(scene, camera);
  }

  start() {
    loop.start();
  }
  stop() {
    loop.stop();
  }

 async init() {
const { parrot, flamingo, stork } = await loadBirds();

scene.add(parrot, flamingo, stork);
}
}

export { World };

// world contains all our different commpoennts and systems
// constructor runs when new world
// pass container, then create camera, scene and rendereer
// these are tools we need for all scenes for it to work
// then we start creating meshes and add to scene
// resizer changes the canvas size to the size of viewport
// rendr function renders
