# Original studio assets

Original meshes constructed with Blender 4.3.2, exported as GLB (glTF 2.0) with UVs and physically based materials. Selected materials include packed albedo, roughness and normal textures. Transparent Cycles renders (600 × 450, 144 samples) are converted to WebP and used for browsers without WebGL. Models and images are generated from original scripts, not copied from other websites.

Rebuild from repository root:
```bash
blender -b -t 6 -P tools/build_studio.py
python tools/pack_studio.py
```

8 GLB models, 11 WebP variants. The green car uses the blue car's mesh with a material override in Three.js and a separately rendered green sprite. Bottle color variants are tinted / material-overridden. GLB buffer views are deduplicated on packing. PNG intermediates are not required at runtime.

Model data is used in the existing course diagrams; the SVG/GSAP/KaTeX system remains in use for mathematical diagrams and step-by-step explanations. 
