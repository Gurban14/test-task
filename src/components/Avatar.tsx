const RING_COLOR = '#8b5cf6'

interface AvatarProps {
  src: string
  alt: string
  className?: string
  active?: boolean
}

export default function Avatar({ src, alt, className = 'w-14 h-14', active = false }: AvatarProps) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      {active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            inset: -4,
            boxShadow: `0 0 0 1px ${RING_COLOR}`,
            borderRadius: '50%',
          }}
        />
      )}
      <img
        src={src}
        alt={alt}
        className="w-full h-full rounded-full object-cover object-center"
      />
    </div>
  )
}
