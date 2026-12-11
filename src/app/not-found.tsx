import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="tr">
      <body style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", background: "#0b0b0c", color: "#f5f5f7", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h1 style={{ fontSize: "2.5rem", margin: 0 }}>404</h1>
          <p>Sayfa bulunamadı · Page not found</p>
          <Link href="/tr" style={{ color: "#c9a45c" }}>Ana sayfa · Home</Link>
        </div>
      </body>
    </html>
  );
}
