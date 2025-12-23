
import { Html } from '@react-three/drei'
import { useProgress } from '@react-three/drei'

const Loader = () => {
        const {progress} = useProgress();
  return (
    <Html center className='text-center font-black text-xl'>
        {progress}% Loaded
    </Html>
  )
}

export default Loader
