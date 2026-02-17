// GradientBackground.js
import React, { useState, useEffect } from "react";


/**
 * GradientBackground Component
 * --------------------------------------------
 * Displays a smooth, transitioning background
 * with multiple gradient color combinations.
 * 
 * Props:
 * - children: React components to render inside the background
 * - gradients: Optional custom gradient list (default used if not provided)
 * - interval: Time interval (in ms) for gradient transition (default: 4000)
 * - style: Optional inline style overrides
 */
const GradientBackground = ({ children, gradients, interval = 4000, style = {} }) => {
  
  // Default set of rotating gradients (horizontal + vertical blend)
 const defaultGradients = [
  // 1. Muted soft blue to light aqua
  "linear-gradient(90deg, #6ca0dc, #70d6d3), linear-gradient(180deg, #a2c4dc, #c4e1e1)",

  // 2. Soft blue to gentle purple
  "linear-gradient(90deg, #7a9cc6, #9b8ecf), linear-gradient(180deg, #a9bce0, #c3b6e1)",

  // 3. Calm aqua to teal
  "linear-gradient(90deg, #5aa8a7, #7dbfc1), linear-gradient(180deg, #9ed7d7, #b2e0e0)",

  // 4. Light purple to muted blue
  "linear-gradient(90deg, #8c7db2, #7ca1c8), linear-gradient(180deg, #b0a7d0, #a9c4e0)",

  // 5. Soft cyan to pale purple
  "linear-gradient(90deg, #6fc2c0, #9b85b5), linear-gradient(180deg, #a2dedc, #c3b6d9)",
];

 


  // Use custom gradients if provided, else use defaults
  const gradientList = gradients && gradients.length ? gradients : defaultGradients;

  // State to track which gradient is currently displayed
  const [currentGradient, setCurrentGradient] = useState(gradientList[0]);

  // useEffect hook to automatically cycle gradients at specified intervals
  useEffect(() => {
    const id = setInterval(() => {
      setCurrentGradient((prev) => {
        const index = gradientList.indexOf(prev);
        return gradientList[(index + 1) % gradientList.length]; // Cycle through gradients
      });
    }, interval);

    return () => clearInterval(id); // Cleanup interval when component unmounts
  }, [gradientList, interval]);

  return (
    <div
      className="gradient-background"  // ✅ CSS class for external styling
      style={{
        background: currentGradient,  // dynamically applied gradient
        ...style,                     // allows custom overrides from parent
      }}
    >
      {children}
    </div>
  );
};

export default GradientBackground;
