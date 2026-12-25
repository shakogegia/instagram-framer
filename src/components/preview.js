/* eslint-disable @next/next/no-img-element */
'use client'
import { useImages, useStore } from '@/providers/store-provider'
import { forwardRef, useEffect, useRef, useState } from 'react'
import classnames from 'classnames'

function clamp(value, limit) {
  return Math.min(limit, Math.max(-limit, value))
}

function Preview({ image }, ref) {
  const { updateImage } = useStore()

  const canvasRef = useRef(null)
  const imageRef = useRef(null)
  const containerRef = useRef(null)

  const [x, setX] = useState(0)
  const [y, setY] = useState(0)

  const dragRef = useRef(null)

  useEffect(() => {
    setX(0)
    setY(0)
  }, [image.scale])

  useEffect(() => {
    if (canvasRef.current) {
      updateImage(image.id, 'width', canvasRef.current.offsetWidth)
    }
  }, [image.id])

  // How far the image can move from the center before its edge enters the frame.
  // Uses layout sizes, because measured bounds lag behind the CSS transition.
  function getDragLimits() {
    const { offsetWidth, offsetHeight } = imageRef.current
    const { clientWidth, clientHeight } = containerRef.current

    const angle = (image.rotate * Math.PI) / 180
    const cos = Math.abs(Math.cos(angle))
    const sin = Math.abs(Math.sin(angle))
    const width = (offsetWidth * cos + offsetHeight * sin) * image.scale
    const height = (offsetWidth * sin + offsetHeight * cos) * image.scale

    return {
      x: Math.max(0, (width - clientWidth) / 2),
      y: Math.max(0, (height - clientHeight) / 2),
    }
  }

  function onPointerDown(e) {
    if (e.button !== 0 || !e.isPrimary) return

    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { offsetX: e.clientX - x, offsetY: e.clientY - y }
  }

  function onPointerMove(e) {
    if (!dragRef.current || !e.isPrimary) return

    const { offsetX, offsetY } = dragRef.current
    const limits = getDragLimits()

    setX(clamp(e.clientX - offsetX, limits.x))
    setY(clamp(e.clientY - offsetY, limits.y))
  }

  function onPointerEnd(e) {
    if (e.isPrimary) dragRef.current = null
  }

  return (
    <div
      id={`canvas-${image.id}`}
      className="min-w-full min-h-full flex justify-center transition-all duration-75"
      ref={(node) => {
        canvasRef.current = node
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      }}
      style={{
        background: image.bgColor,
        padding: `${image.padding}px`,
      }}
    >
      <div
        className={classnames(
          'flex justify-center items-center',
          'w-full h-full max-w-full max-h-full overflow-hidden relative transition-all duration-75',
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        ref={containerRef}
        // Let touch drags move a zoomed image instead of scrolling the page.
        style={{ touchAction: image.scale > 1 ? 'none' : undefined }}
      >
        <img
          ref={imageRef}
          src={image.image}
          draggable={false}
          style={{
            border: `${image.border}px solid ${image.borderColor}`,
            transform: `translate(${x}px, ${y}px) rotate(${image.rotate}deg) scale(${image.scale}) scaleX(${image.scaleX}) scaleY(${image.scaleY})`,
            transformOrigin: 'center',
            objectFit: image.objectFit,
            width: image.objectFit === 'cover' ? '100%' : undefined,
            height: image.objectFit === 'cover' ? '100%' : undefined,
            maxWidth: image.objectFit === 'contain' ? '100%' : undefined,
            maxHeight: image.objectFit === 'contain' ? '100%' : undefined,
          }}
          alt="Post preview"
          className="transition-transform duration-75"
        />
      </div>
    </div>
  )
}

export default forwardRef(Preview)
