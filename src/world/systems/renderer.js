
function createRenderer() {
    const r = new THREE.WebGLRenderer({ antialias: true});

    
    // physically correct lighting 
    // light fades with distance (invesrse square law)
    r.physicallyCorrectLights = true;
    
    return r;

}

export {createRenderer};

