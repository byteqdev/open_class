import SectionTitle from "./section-title";

import { getTestimonials } from "@/lib/actions/testimonial.actions";

export default async function Testimonials() {
  const testimonials =
    await getTestimonials();

  return (
    <section className="py-32">

      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          title="What Students Say"
          subtitle="Thousands of learners trust OpenClass worldwide."
        />

        <div className="grid gap-8 md:grid-cols-2">

          {testimonials.map((item) => (
            <div
              key={item.id}
              className="glass rounded-3xl p-8"
            >
              <p className="text-lg leading-relaxed text-zinc-300">
                “{item.content}”
              </p>

              <div className="mt-8">

                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="text-green-400">
                  {item.role}
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}