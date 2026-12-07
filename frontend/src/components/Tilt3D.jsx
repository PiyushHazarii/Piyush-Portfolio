import { useCallback, useRef } from 'react'

/**
 * Tilt3D — wraps children in a pointer-reactive 3D plane.
 * Writes --rx / --ry (rotation) and --mx / --my (spotlight origin) to the node.
 */
export default function Tilt3D({
  children,
  className = '',
  intensity = 9,
  scale = 1.012,
  as: Tag = 'div',
  ...rest
}) {
  const nodeRef = useRef(null)
  const frameRef = useRef(0)

  const handleMove = useCallback(
    (event) => {
      const node = nodeRef.current
      if (!node) return

      const rect = node.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height

      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      frameRef.current = requestAnimationFrame(() => {
        node.classList.add('is-tilting')
        node.style.setProperty('--rx', `${((0.5 - py) * intensity).toFixed(2)}deg`)
        node.style.setProperty('--ry', `${((px - 0.5) * intensity).toFixed(2)}deg`)
        node.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`)
        node.style.setProperty('--my', `${(py * 100).toFixed(2)}%`)
      })
    },
    [intensity]
  )

  const handleLeave = useCallback(() => {
    const node = nodeRef.current
    if (!node) return
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    node.classList.remove('is-tilting')
    node.style.setProperty('--rx', '0deg')
    node.style.setProperty('--ry', '0deg')
    node.style.setProperty('--mx', '50%')
    node.style.setProperty('--my', '50%')
  }, [])

  return (
    <Tag
      ref={nodeRef}
      className={`tilt3d ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ '--tilt-scale': scale }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
