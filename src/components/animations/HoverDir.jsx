import { useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";

export default function HoverDir({ children, overlay, className = "" }) {
    const wrapperRef = useRef(null);
    const controls = useAnimationControls();

    const getDirection = (e) => {
        const box = wrapperRef.current.getBoundingClientRect();
        const w = box.width;
        const h = box.height;

        const x = (e.clientX - box.left - w / 2) * (w > h ? h / w : 1);
        const y = (e.clientY - box.top - h / 2) * (h > w ? w / h : 1);

        const d = Math.round((Math.atan2(y, x) / Math.PI + 1) * 2) % 4;

        // 0: right → 1: bottom → 2: left → 3: top
        return d;
    };

    const directionVariants = {
        0: { x: "-100%", y: 0 },   // from right
        1: { x: 0, y: "-110%" },   // from bottom
        2: { x: "100%", y: 0 },  // from left
        3: { x: 0, y: "100%" },  // from top
    };

    const handleEnter = (e) => {
        const d = getDirection(e);

        // Start overlay just outside container
        controls.set(directionVariants[d]);

        // Animate overlay into view
        controls.start({
            x: 0,
            y: 0,
            opacity: 1,
            transition: { duration: 0.25, ease: "easeOut" }
        });
    };

    const handleLeave = (e) => {
        const d = getDirection(e);

        // Animate overlay out in same direction
        controls.start({
            ...directionVariants[d],
            opacity: 1,
            transition: { duration: 0.25, ease: "easeOut" }
        });
    };

    return (
        <div
            ref={wrapperRef}
            className={`hoverdir-wrapper ${className}`}
            style={{ position: "relative", overflow: "hidden" }}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
        >
            {children}

            {/* Direction-aware overlay */}
            <motion.div
                animate={controls}
                initial={{ opacity: 0 }}
                className="hoverdir-overlay"
                style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    top: 0,
                    left: 0,
                    pointerEvents: "none"
                }}
            >
                {overlay}
            </motion.div>
        </div>
    );
}