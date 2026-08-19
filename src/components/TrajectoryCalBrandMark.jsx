/**
 * TrajectoryCal nav logo — same DOM/CSS as the live site:
 * <span class="brand-mark"><i></i><i></i></span>
 * @see public/trajectorycal/assets/site.css (.brand-mark)
 */
const TrajectoryCalBrandMark = ({ size = 27, className = "" }) => {
  const scale = size / 27;

  return (
    <span
      className={`inline-block relative flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        className="absolute top-0 left-0"
        style={{
          width: 27,
          height: 27,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <i
          className="absolute block rounded-[5px] border-[1.5px] border-[#6AA7FF] bg-[#6aa7ff17]"
          style={{ width: 18, height: 18, top: 4, left: 0, transform: "rotate(45deg)" }}
        />
        <i
          className="absolute block rounded-[5px] border-[1.5px] border-[#69EFC6] bg-[#69efc612]"
          style={{ width: 14, height: 14, top: 6, right: 0, transform: "rotate(45deg)" }}
        />
      </span>
    </span>
  );
};

export default TrajectoryCalBrandMark;
