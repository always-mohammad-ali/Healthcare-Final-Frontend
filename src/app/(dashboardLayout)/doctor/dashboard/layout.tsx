

export default function DoctorDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <h1>Doctor Dashboard Layout</h1>
      <body className="min-h-full flex flex-col">{children}</body>
   </>
  );
}
