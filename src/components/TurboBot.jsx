
import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export function TurboBot(props) {
  const { nodes, materials } = useGLTF('/public/public/assets/turbobolt_the_cartoon_robot.glb')
  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <group scale={123.995}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.model_Material001_0.geometry}
            material={materials['Material.001']}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.model_Material001_0_1.geometry}
            material={materials['Material.001']}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/public/public/assets/turbobolt_the_cartoon_robot.glb')