export default function WaveDivider({ topColor = '#4F46E5', bottomColor = '#F4F5F7', flip = false }) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-10 sm:h-14 md:h-20 block ${flip ? 'scale-x-[-1]' : ''}`}
        preserveAspectRatio="none"
      >
        <path
          d="M0 32C180 86 360 86 540 48C720 10 900 -10 1080 28C1260 66 1350 76 1440 44V90H0V32Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  )
}
