interface FooterProps {
  text?: string;
}

export function Footer({
  text = "Mockup tata letak Dashboard GRM · disusun oleh A+CSR Indonesia · angka dari model data dummy (185 kasus, 2025)",
}: FooterProps) {
  return (
    <div className="mt-4 text-center text-[11px] text-muted">{text}</div>
  );
}
