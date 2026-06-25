export function ScannerOverlay() {
  return (
    <>
      {/* COR */}
      <div
        className="
          absolute
          border-2
          border-yellow-400
        "
        style={{
          top: "40%",
          left: "20%",
          width: "50%",
          height: "4%",
        }}
      />

      {/* LARGURA */}
      <div
        className="
          absolute
          border-2
          border-pink-500
        "
        style={{
          top: "44%",
          left: "20%",
          width: "17%",
          height: "5%",
        }}
      />

      {/* ALTURA */}
      <div
        className="
          absolute
          border-2
          border-blue-500
        "
        style={{
          top: "44%",
          right: "43%",
          width: "17%",
          height: "5%",
        }}
      />
      <div
        className="
          absolute
          border-2
          border-red-500
        "
        style={{
          top: "25%",
          left: "20%",
          width: "60%",
          height: "50%",
        }}
      />
    </>
  );
}
