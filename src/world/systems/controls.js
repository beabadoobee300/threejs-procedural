
function createControls(camera, canvas) {
    const controls = new THREE.OrbitControls(camera, canvas);

    controls.enableDamping = true;
    // controls.autoRotate = true;
    // controls.autoRotateSpeed = 0.25;
    controls.tick = () => controls.update();
return controls;
}

export {createControls};