import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { WheelSegment } from '../types';

interface WheelProps {
  segments: WheelSegment[];
  mustSpin: boolean;
  prizeNumber: number; // The winning segment index
  onFinished: () => void;
}

const Wheel: React.FC<WheelProps> = ({ segments, mustSpin, prizeNumber, onFinished }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);

  // Wheel configuration
  const size = 600; 
  const radius = size / 2;
  const cx = size / 2;
  const cy = size / 2;

  useEffect(() => {
    if (!svgRef.current || segments.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous render

    const g = svg.append("g")
      .attr("transform", `translate(${cx},${cy})`);

    const pie = d3.pie<WheelSegment>()
      .sort(null)
      .value(1); // Equal size slices

    const arc = d3.arc<d3.PieArcDatum<WheelSegment>>()
      .innerRadius(30)
      .outerRadius(radius - 5);

    const arcs = g.selectAll("path")
      .data(pie(segments))
      .enter()
      .append("g");

    // Draw slices
    arcs.append("path")
      .attr("d", arc)
      .attr("fill", (d) => d.data.color)
      .attr("stroke", "#0f172a")
      .attr("stroke-width", segments.length > 80 ? 0.5 : 1);

    // Draw Labels
    arcs.append("text")
      .attr("transform", (d) => {
        const [x, y] = arc.centroid(d);
        const rotate = (d.startAngle + d.endAngle) / 2 * (180 / Math.PI) + 90;
        // Move text to outer edge. 
        // 1.7 multiplier is roughly (radius-10)/(radius/2 + 30/2) for this size
        return `translate(${x * 1.7},${y * 1.7}) rotate(${rotate + 90})`; 
      })
      .attr("dy", "0.35em")
      .attr("text-anchor", "middle")
      .text((d) => d.data.label)
      .style("font-size", segments.length > 100 ? "10px" : segments.length > 50 ? "14px" : "20px")
      .style("fill", "#fff")
      .style("font-weight", "800")
      .style("text-shadow", "0px 1px 2px rgba(0,0,0,0.5)")
      .style("pointer-events", "none"); 

    // Outer ring
    svg.append("circle")
      .attr("cx", cx)
      .attr("cy", cy)
      .attr("r", radius - 2)
      .attr("fill", "none")
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 8);
      
    // Center decorative circle
    svg.append("circle")
      .attr("cx", cx)
      .attr("cy", cy)
      .attr("r", 25)
      .attr("fill", "#0f172a")
      .attr("stroke", "#fff")
      .attr("stroke-width", 3);

  }, [segments, size]);

  // Handle Spinning
  useEffect(() => {
    if (mustSpin && segments.length > 0) {
      const segmentAngle = 360 / segments.length;
      
      // Random extra rotations (8 to 12 for longer spin)
      const extraRotations = 10 * 360; 
      
      const winningAngle = (prizeNumber * segmentAngle) + (segmentAngle / 2);
      
      // Total rotation needed
      const newRotation = rotation + extraRotations + (360 - winningAngle);

      setRotation(newRotation);
    }
  }, [mustSpin, prizeNumber, segments.length]);

  return (
    <div ref={containerRef} className="relative flex items-center justify-center w-full h-full overflow-visible">
      {/* Pointer */}
      <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 z-30">
        <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[35px] border-t-red-500 filter drop-shadow-lg transform -translate-y-1"></div>
      </div>

      {/* The Rotating Wheel */}
      <div
        className="w-full h-full flex items-center justify-center transition-transform will-change-transform"
        style={{ 
          transform: `rotate(${rotation}deg)`,
          transitionDuration: '8000ms',
          transitionTimingFunction: 'cubic-bezier(0.15, 0, 0.10, 1)' // Slight adjustment to ease
        }}
        onTransitionEnd={onFinished}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full drop-shadow-2xl"
        />
      </div>
    </div>
  );
};

export default Wheel;