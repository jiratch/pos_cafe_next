import React from "react";

export default function WaveBg() {
  return (
    <>
      <div className="wave-bg" aria-hidden="true">
        <div className="wave-bg__mid" /> {/* คลื่นลูกที่ 2 */}
        <div className="wave-bg__top" /> {/* คลื่นลูกที่ 1 (อยู่บนสุด) */}
      </div>
    </>
  );
}
