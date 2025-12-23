import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float } from '@react-three/drei'
import { TurboBot } from '../components/TurboBot'
import { SilverSoldier } from '../components/SilverSoldier'
import Loader from '../components/Loader'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import AboutSection2 from '../components/AboutSection2'

const About = () => {
  return (
    <section className="c-space section-spacing" style={{

    }}>
      <h2 className="text-heading">About Me</h2>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mt-12">

        {/* ------------------------------ */}
        {/* Row 1 — TurboBot + About Text */}
        {/* ------------------------------ */}

        {/* Left: TurboBot */}
        <div className="col-span-2 h-[18rem] rounded-xl bg-blue-500 p-4">
          <Canvas camera={{ position: [3, 2.5, 4], fov: 50 }}>
            <ambientLight intensity={0.9} />
            <directionalLight position={[5, 5, 5]} intensity={1} />

            <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
              <Suspense fallback={<Loader />}>
                <group position={[0, -0.5, 0]}>
                  <TurboBot scale={1.1} />
                </group>
              </Suspense>
            </Float>

            <OrbitControls enableZoom={true} />
          </Canvas>
        </div>

        {/* Right: TurboBot Text */}
        <div className="col-span-4 p-8 rounded-xl grid-default-color">
          <p className="text-xl leading-relaxed font-light">
            TurboBot represents my creative side.  
            I love building fun, interactive, and animated 3D elements using Three.js
            and React Three Fiber. This robot reflects my passion for futuristic UI
            design and playful animations.
          </p>
        </div>

        {/* ------------------------------ */}
        {/* Row 2 — SilverSoldier + About Text */}
        {/* ------------------------------ */}

        {/* Left: Silver Soldier */}
        <div className="col-span-2 h-[18rem] rounded-xl bg-red-500 p-4">
          <Canvas camera={{ position: [3, 2.5, 4], fov: 50 }}>
  <ambientLight intensity={1} />
  <directionalLight position={[5, 5, 5]} intensity={1.2} />

  <EffectComposer>
    <Bloom
      intensity={1.5}
      luminanceThreshold={0}
      luminanceSmoothing={0.2}
      mipmapBlur
    />
  </EffectComposer>

  <Float speed={1.2} rotationIntensity={1} floatIntensity={1}>
    <Suspense fallback={<Loader />}>
      <group position={[0, -1.2, 0]}>
        <SilverSoldier scale={0.9} />
      </group>
    </Suspense>
  </Float>

  <OrbitControls enableZoom={true} />
          </Canvas>
        </div>

        {/* Right: Silver Soldier Text */}
        <div className="col-span-4 p-8 rounded-xl grid-default-color">
          <p className="text-xl leading-relaxed font-light">
            The Silver Soldier represents my technical skills and discipline.  
            I enjoy diving deep into Python, backend systems, APIs, and automation.
            This animated model symbolizes clean architecture, strong logic, and
            futuristic thinking in my development work.
          </p>
        </div>

      </div>
          {/* End of About Section 1 */}
          <AboutSection2 />
    </section>

    



  )
}

export default About
