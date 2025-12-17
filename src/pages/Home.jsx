import React from "react";
import ChatWidget from "../components/ChatWidget";

function Home() {
  return (
    <div>
      <section className="relative h-screen w-full">
        {/* Background Image */}
        <img
          src="https://img.freepik.com/free-photo/modern-background-with-lines_1361-3533.jpg"
          alt="Hero"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay (optional, improves text contrast) */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 flex h-full items-center justify-center text-white">
          <h1 className="text-5xl font-bold">AI Powered Business Platform</h1>
        </div>
      </section>

      <section className="bg-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          {/* Heading */}
          <div className="mb-10 inline-block px-6 py-3">
            <h2 className="text-3xl font-bold text-black">
              Build Your Website with AI
            </h2>
          </div>

          {/* Description */}
          <p className="mx-auto max-w-3xl text-lg text-gray-700">
            BusinessAI helps you create modern, professional websites using
            artificial intelligence. From layout generation to content creation,
            our AI-driven platform builds responsive websites tailored to your
            business needs in minutes.
          </p>

          {/* Highlight */}
          <div className="mb-7 mt-7 inline-block rounded-lg bg-[#6a994e] px-6 py-3">
            <h2 className="text-3xl font-semibold text-white">
              Design, Content, and Performance — Powered by AI
            </h2>
          </div>

          {/* Demo Section */}
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Demo Card 1 */}
            <div className="group rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="mb-4 text-xl font-semibold text-gray-800">
                AI Website Builder
              </h3>

              <img
                src="https://www.shutterstock.com/image-photo/person-using-smartphone-interact-friendly-600nw-2482428287.jpg"
                alt="AI Website Builder"
                className="mb-4 h-48 w-full rounded-lg object-cover"
              />

              <p className="text-gray-600">
                Generate complete website layouts instantly by answering a few
                questions — no design or coding skills required.
              </p>
            </div>

            {/* Demo Card 2 */}
            <div className="group rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="mb-4 text-xl font-semibold text-gray-800">
                AI Content Generation
              </h3>

              <img
                src="https://img.freepik.com/free-photo/data-analytics-tablet_23-2151957101.jpg?semt=ais_hybrid&w=740&q=80"
                alt="AI Content"
                className="mb-4 h-48 w-full rounded-lg object-cover"
              />

              <p className="text-gray-600">
                Automatically generate website content, headlines, and CTAs
                optimized for engagement and conversions.
              </p>
            </div>

            {/* Demo Card 3 */}
            <div className="group rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="mb-4 text-xl font-semibold text-gray-800">
                Responsive & SEO Ready
              </h3>

              <img
                src="https://www.talentelgia.com/blog/wp-content/uploads/2024/09/AI-in-Business.webp"
                alt="SEO Ready Website"
                className="mb-4 h-48 w-full rounded-lg object-cover"
              />

              <p className="text-gray-600">
                Every website is fully responsive, fast-loading, and optimized
                for search engines across all devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-800 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          {/* Heading */}
          <h1 className="mb-10 text-4xl font-bold leading-tight text-white md:text-6xl">
            Get Inspired and Create a
            <br />
            Professional Website with AI Today!
          </h1>

          {/* CTA Button */}
          <button className="rounded-xl bg-[#ECF4E8] px-8 py-4 text-lg mt-4 font-semibold text-[#6a994e] transition hover:bg-white">
            Exclusive Features
          </button>
        </div>
      </section>

      <section className="bg-gray-200 py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* Heading */}
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-xl text-gray-600">Why choose us?</h2>
            <h1 className="text-4xl font-bold text-gray-800">
              Exclusive Features
            </h1>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold text-gray-800">
                Modern Frontend
              </h3>
              <p className="mb-4 text-gray-600">
                Built using modern frontend technologies for speed, scalability,
                and stunning UI.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>⚛️ React</li>
                <li>🎨 Tailwind CSS</li>
                <li>🧠 Redux Toolkit</li>
                <li>⚡ Vite</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold text-gray-800">
                Powerful Backend
              </h3>
              <p className="mb-4 text-gray-600">
                Reliable backend architecture designed for performance and
                security.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>🟢 Node.js</li>
                <li>🚀 Express.js</li>
                <li>🍃 MongoDB</li>
                <li>🔐 JWT Authentication</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold text-gray-800">
                AI & Real-time
              </h3>
              <p className="mb-4 text-gray-600">
                AI-powered automation and real-time communication built-in.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>🤖 AI Chatbot</li>
                <li>🐍 Python AI Services</li>
                <li>🔌 Socket.io</li>
                <li>📊 Smart Analytics</li>
              </ul>
            </div>

            {/* Card 4 — CENTERED */}
            <div className="md:col-span-3 flex justify-center">
              <div className="w-full max-w-md rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="mb-3 text-xl font-semibold text-gray-800">
                  Responsive Websites
                </h3>

                <p className="mb-4 text-gray-600">
                  Fully responsive websites that adapt seamlessly across
                  desktops, tablets, and mobile devices for an optimal user
                  experience.
                </p>

                <ul className="space-y-2 text-gray-700">
                  <li>📱 Mobile-First Design</li>
                  <li>🖥️ Desktop & Tablet Optimized</li>
                  <li>🎨 Tailwind CSS Layouts</li>
                  <li>⚡ Fast & Lightweight UI</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChatWidget />
    </div>
  );
}

export default Home;
