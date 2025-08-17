
function createLights() {

    const ambientLight = new THREE.HemisphereLight(
  'white', // bright sky color
  'darkslategrey', // dim ground color
  2, // intensity
);

    const light = new THREE.DirectionalLight('white', 8);

    light.position.set(10,10,10);

    return {light, ambientLight};

}
export {createLights};