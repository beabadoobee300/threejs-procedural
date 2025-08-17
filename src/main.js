import { World } from './world/World.js';

async function main() {

    const c = document.querySelector('#scene-container');

    const world = new World(c);

    await world.init();

    world.start();

}

main().catch((err) => {
  console.error(err);
});

// world is all three js code compartmentalized
// we get container and pass container to world, so 
// that world knows where to render to
// then we render