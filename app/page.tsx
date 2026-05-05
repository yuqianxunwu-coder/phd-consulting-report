'use client';
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    major: "",
    school: "",
    degree: "",
    businessExp: "",
    target: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you! Your report request has been received.\n\n${JSON.stringify(form, null, 2)}`);
    // TODO: later replace alert with real submission / payment
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-4 text-center">
        PhD → Consulting in 30 Days
      </h1>
      <p className="mb-8 text-center text-gray-700">
        Get your personalized strategy report for landing consulting roles.
      </p>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md space-y-4">
        <div>
          <label className="block mb-1 font-medium">Major</label>
          <input name="major" value={form.major} onChange={handleChange} className="w-full border px-3 py-2 rounded" placeholder="e.g., Bioengineering" />
        </div>

        <div>
          <label className="block mb-1 font-medium">School</label>
          <input name="school" value={form.school} onChange={handleChange} className="w-full border px-3 py-2 rounded" placeholder="e.g., Northeastern University" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Degree</label>
          <select name="degree" value={form.degree} onChange={handleChange} className="w-full border px-3 py-2 rounded">
            <option value="">Select Degree</option>
            <option value="MS">MS</option>
            <option value="PhD">PhD</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Business Experience</label>
          <select name="businessExp" value={form.businessExp} onChange={handleChange} className="w-full border px-3 py-2 rounded">
            <option value="">Select Option</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Target Consulting Role</label>
          <input name="target" value={form.target} onChange={handleChange} className="w-full border px-3 py-2 rounded" placeholder="e.g., McKinsey, BCG" />
        </div>

<button
  type="button"
  onClick={() => window.open("https://tally.so/r/rj2WNL", "_blank")}
  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
>
  Get My Report ($19)
</button>
      </form>
    </div>
  );
}
