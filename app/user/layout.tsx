export default function DashboardLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
      <html lang="en">
        <body>
          {/* Layout UI */}
          {/* Place children where you want to render a page or nested layout */}
          <div> layout User header </div>
          <main>{children}</main>
          <div> layout User Footer </div>

        </body>
      </html>
    )
  }