class Resizer {
  constructor(container, camera, renderer) {
    // set initial size on load
    setSize(container, camera, renderer);

    window.addEventListener("resize", () => {
        setSize(container,camera,renderer);
        
        this.onResize();
    });
  }
  onResize() {}
}

const setSize = (container, camera, renderer) => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);

};

export {Resizer};

// constructor
// we get aspect ratio from width / height so pixels dont stretch
// after changing aspect we have to update projection matrix
// then we set size and pixel ratio