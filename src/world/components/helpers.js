
function createAxesHelper() {
  const helper = new THREE.AxesHelper(3);
  helper.position.set(-3.5, 0, -3.5);
  return helper;
}

function createGridHelper() {
  const helper = new THREE.GridHelper(6);
  return helper;
}

export { createAxesHelper, createGridHelper };
