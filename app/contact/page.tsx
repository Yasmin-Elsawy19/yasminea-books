import FadeUp from "@/components/FadeUp";
import SlideIn from "@/components/SlideIn";
import {
  Mail,
  Phone,
  MapPin,

   
  Globe,
  ChevronDown,
} from "lucide-react";

export default function ContactPage() {
  return (
    <section className="bg-gray-50">

      {/* Hero */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <FadeUp>
            <h1 className="text-5xl font-bold md:text-6xl">
              Get In Touch
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
              Have a project idea, collaboration opportunity,
              or just want to say hello? I'd love to hear from you.
            </p>
          </FadeUp>

        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left Side */}

          <SlideIn direction="left">
            <div>

              <h2 className="mb-8 text-3xl font-bold">
                Contact Information
              </h2>

              <div className="space-y-6">

                <div className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow-md">
                  <div className="rounded-full bg-blue-100 p-4">
                    <Mail className="text-blue-600" />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Email
                    </h3>

                    <p className="text-gray-600">
                      yasminelsawy26@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow-md">
                  <div className="rounded-full bg-blue-100 p-4">
                    <Phone className="text-blue-600" />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Phone
                    </h3>

                    <p className="text-gray-600">
                      +20 101 619 2810
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow-md">
                  <div className="rounded-full bg-blue-100 p-4">
                    <MapPin className="text-blue-600" />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Location
                    </h3>

                    <p className="text-gray-600">
                      Cairo, Egypt
                    </p>
                  </div>
                </div>

              </div>

              {/* Social */}
            </div>  
          </SlideIn>

          {/* Form */}

          <SlideIn direction="right">

            <form className="rounded-3xl bg-white p-8 shadow-xl">

              <h2 className="mb-8 text-3xl font-bold">
                Send a Message
              </h2>

              <div className="grid gap-5">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="rounded-xl border p-4 outline-none transition focus:border-blue-600"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="rounded-xl border p-4 outline-none transition focus:border-blue-600"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="rounded-xl border p-4 outline-none transition focus:border-blue-600"
                />

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="rounded-xl border p-4 outline-none transition focus:border-blue-600"
                />

                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700"
                >
                  Send Message
                </button>

              </div>

            </form>

          </SlideIn>

        </div>

        {/* FAQ */}

        <div className="mt-24">

          <FadeUp>
            <h2 className="mb-12 text-center text-4xl font-bold">
              Frequently Asked Questions
            </h2>
          </FadeUp>

          <div className="space-y-5">

            <details className="rounded-2xl bg-white p-6 shadow">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                What services do you offer?
                <ChevronDown />
              </summary>

              <p className="mt-4 text-gray-600">
                Front-End Development, Responsive Websites,
                Landing Pages, and UI Implementation.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                Do you work remotely?
                <ChevronDown />
              </summary>

              <p className="mt-4 text-gray-600">
                Yes, I work remotely with clients worldwide.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                What technologies do you use?
                <ChevronDown />
              </summary>

              <p className="mt-4 text-gray-600">
                HTML, CSS, JavaScript, TypeScript,
                React, Next.js and Tailwind CSS.
              </p>
            </details>

          </div>

        </div>

        {/* CTA */}

        <FadeUp>

          <div className="mt-24 rounded-3xl bg-blue-600 p-12 text-center text-white">

            <h2 className="text-4xl font-bold">
              Let's Build Something Amazing Together
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              Whether it's a portfolio, business website,
              or a modern web application,
              I'm ready to bring your ideas to life.
            </p>

          </div>

        </FadeUp>

      </div>

    </section>
  );
}