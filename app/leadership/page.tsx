import Image from "next/image";
import { Metadata } from "next";
import { TeamOutlined } from "@ant-design/icons";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Leadership — KEYOB",
  description: "Meet the KEYOB leadership and board team.",
};

const leaders = [
  {
    name: "Jawad Siddique",
    title: "Co-Founder & Director Solution of KEYOB",
    location: "Australia Office",
    image: "/images/Jawad.jpeg",
  },
  {
    name: "Ehsan Alvi",
    title: "Co-Founder & Director Solution of KEYOB",
    location: "Australia Office",
    image: "/images/ehsan.png",
  },
  {
    name: "Paul Nicholls",
    title: "Board Member & Advisor at KEYOB",
    location: "Australia Office",
    image: "/images/Paul.png",
  },
  {
    name: "Dr. Feras Abou",
    title: "Board Member & Advisor at KEYOB",
    location: "Australia Office",
    image: "/images/Feras.png",
  },
  {
    name: "Dr. Shafiq Urréhman",
    title: "Executive Director",
    location: "Sweden Office",
    image: "/images/shafiq.png",
  },
  {
    name: "AbdulMalik Alvi",
    title: "Director Solutions",
    location: "Lahore Pakistan Office",
    image: "/images/Alvi.png",
  },
  {
    name: "Mansoor Ahmed",
    title: "Chief Technology Officer",
    location: "Pakistan Office",
    image: "/images/mansoor.jpeg",
  },
  {
    name: "Muhammad Asif",
    title: "Board Member & Director Solution at KEYOB",
    location: "Oklahoma USA",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Leadership", href: "/leadership" }]} />

      <div className="min-h-screen bg-[#0B1221] pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-4 text-[#00F5D4] uppercase tracking-[0.24em] text-xs font-semibold">
            <TeamOutlined className="text-base" />
            Board of Directors
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Leadership Team
          </h1>
          <p className="text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Our leadership blends enterprise delivery, secure AI governance and operational expertise across Australia, Sweden and Pakistan.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {leaders.map((person) => (
            <div key={person.name} className="rounded-3xl border border-white/10 bg-white/[0.025] overflow-hidden shadow-[0_20px_60px_-40px_rgba(0,0,0,0.6)]">
              <div className="relative bg-slate-900/70 h-72 flex items-center justify-center">
                {person.image ? (
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={160}
                    height={160}
                    className="rounded-full object-cover border border-white/10 shadow-lg"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-[#0B1221] border border-white/10 flex items-center justify-center text-[#00F5D4] text-3xl font-bold uppercase">
                    {person.name.split(" ").map((word) => word[0]).join("")}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B1221] via-transparent to-transparent" />
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-semibold text-white mb-2">{person.name}</h2>
                <p className="text-slate-400 mb-4 leading-relaxed">{person.title}</p>
                <p className="text-slate-500 text-sm uppercase tracking-[0.18em] font-semibold">{person.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
