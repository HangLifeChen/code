import { useEffect, useRef, useState } from "react"
import { Camera, Vector3 } from "three"

interface InfoBoxProps {
  pos3D: Vector3
  camera: Camera
  domElement: HTMLCanvasElement
}

const InfoBox = ({ pos3D, camera, domElement }: InfoBoxProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 10, y: 10 })

  useEffect(() => {
    const projected = pos3D.clone().project(camera)
    const screenX = (projected.x * 0.5 + 0.5) * domElement.clientWidth
    const screenY = (-projected.y * 0.5 + 0.5) * domElement.clientHeight

    const box = ref.current?.getBoundingClientRect()
    if (!box) return

    const overflowRight = screenX + box.width > window.innerWidth
    const overflowBottom = screenY + box.height > window.innerHeight

    const xOffset = overflowRight ? -box.width - 10 : 10
    const yOffset = overflowBottom ? -box.height - 10 : 10

    setOffset({ x: xOffset, y: yOffset })
  }, [pos3D, camera, domElement])

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        background: 'red',
        color: '#fff',
        padding: '12px',
        borderRadius: '6px',
        height: '480px',
        overflowY: 'auto',
        width: '220px'
      }}
    >
    </div>
  )
}

export default InfoBox
