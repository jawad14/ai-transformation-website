import { PlayCircleOutlined } from "@ant-design/icons";

const testimonials = [
  {
    id: "testimonial-1",
    client: "Rashid Mubashir",
    role: "CEO, The Coaching Institute",
    company: "The Coaching Institute",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with actual video
    thumbnail: "/images/testimonial-1.jpg",
    quote: "KEYOB's AI solutions have transformed how we deliver coaching to our clients. The system understands our unique workflow and has increased our operational efficiency by 40%.",
    duration: "2:34"
  },
  {
    id: "testimonial-2",
    client: "Darren Connolly",
    role: "CEO, Investment Market",
    company: "Investment Market",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with actual video
    thumbnail: "/images/testimonial-2.jpg",
    quote: "Working with KEYOB was a game-changer for our investment strategy. Their AI implementation gave us real-time insights that improved our decision-making process significantly.",
    duration: "2:45"
  },
  {
    id: "testimonial-3",
    client: "Mike",
    role: "VP, BestValue Auto Parts",
    company: "BestValue Auto Parts",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with actual video
    thumbnail: "/images/testimonial-3.jpg",
    quote: "KEYOB's team understood our supply chain challenges right away. They built an AI solution that reduced our inventory costs and improved fulfillment times. It's exceeded our expectations.",
    duration: "2:50"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-[#0d1423] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
            Client Success Stories
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Real Results from Real Companies
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Don't just take our word for it. Hear directly from the teams who've transformed their businesses with our AI solutions.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group bg-white/[0.03] border border-[#E2E8F0]/15 rounded-2xl overflow-hidden hover:border-[#00F5D4]/40 transition-all duration-300 cursor-pointer"
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-slate-800 overflow-hidden">
                {/* Placeholder for video thumbnail - replace with actual image */}
                <div className="w-full h-full bg-gradient-to-br from-[#00F5D4]/20 to-[#0066ff]/20 flex items-center justify-center">
                  <div className="text-center">
                    <PlayCircleOutlined className="text-4xl text-[#00F5D4] mb-2" />
                    <p className="text-white text-sm font-medium">Watch Testimonial</p>
                    <p className="text-slate-400 text-xs">{testimonial.duration}</p>
                  </div>
                </div>

                {/* Play overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <PlayCircleOutlined className="text-4xl text-white drop-shadow-lg" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <blockquote className="text-slate-300 text-sm leading-relaxed mb-4 italic">
                  "{testimonial.quote}"
                </blockquote>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-white font-semibold text-sm">
                    {testimonial.client}
                  </p>
                  <p className="text-[#00F5D4] text-xs font-medium">
                    {testimonial.role}
                  </p>
                  <p className="text-slate-500 text-xs">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-slate-400 mb-6">
            Ready to join these success stories?
          </p>
          <div className="inline-flex items-center gap-2 bg-[#00F5D4]/10 border border-[#00F5D4]/25 rounded-full px-6 py-3">
            <span className="text-[#00F5D4] text-sm font-medium">
              📞 Schedule a call to discuss your AI journey
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}