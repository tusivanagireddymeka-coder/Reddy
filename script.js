function updateDraw(deltaTime) {
    modelgroup.rotation.set(-camera.rotation.x, -camera.rotation.y, 0);

    if (options.isanimate) {
        matrix.makeRotationY(
            (clock.getDelta() * 0.7 * Math.PI) / period
        );

        camera.position.applyMatrix4(matrix);
        camera.lookAt(frontcard.position);
    }

    bloomPass.threshold = options.bloomThreshold;
    bloomPass.strength = options.bloomStrength;
    bloomPass.radius = options.bloomRadius;

    if (skullmaterial) {
        skullmaterial.uniforms.time.value = deltaTime / 4000;

        eye2.material.color.setRGB(...options.color2);
        eye.material.color.setRGB(...options.color2);
    }
}