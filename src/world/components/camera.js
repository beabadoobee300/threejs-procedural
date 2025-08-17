
function createCamera() {
    const c = new THREE.PerspectiveCamera(
        35, // fov = Field Of View
        1, // aspect ratio (dummy value)
        0.1, // near clipping plane
        100, // far clipping plane
    )
    c.position.set(0,0,10);

    return c;
}
export { createCamera };

