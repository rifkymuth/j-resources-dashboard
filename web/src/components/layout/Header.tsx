/**
 * Top gradient bar with the JR logo square + company title/subtitle.
 * Static — Server Component.
 */
export function Header() {
  return (
    <header
      className="flex items-center gap-4 px-5 py-3 text-white"
      style={{
        background: "linear-gradient(90deg, var(--color-primary), var(--color-primary-dark))",
      }}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold font-extrabold text-[#3a2e00]">
        JR
      </div>
      <div>
        <h1 className="m-0 text-base font-bold leading-tight">
          Dashboard Grievance Redress Mechanism (GRM)
        </h1>
        <p className="m-0 mt-[2px] text-[11.5px] opacity-85">
          PT J-Resources Bolaang Mongondow · Sulawesi Utara · Mockup tata letak — data dummy 2025
        </p>
      </div>
    </header>
  );
}
