"use client";

export default function HeroSection() {
  return (
    <section className="flex flex-col-reverse sm:flex-row items-center justify-between px-6 py-12 bg-gray-50">
      <div className="max-w-xl space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Request a ride for now or later
        </h1>
        <p className="text-gray-600">
          
        </p>
        {/* Removed RideForm */}
      </div>
      <div className="w-full sm:w-1/2">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkpU8g4Z6Zp6zNNUWOzp0LaXrP3XbdAmzyqg&ss://img.freepik.com/free-vector/traveling-concept-illustration_114360-1197.jpg"
          alt="Travel illustration"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}
