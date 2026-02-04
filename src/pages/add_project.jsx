import { useState } from "react";
import axios from "axios";

export default function AddProject() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    link: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setMessage("Please upload an image");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("link", formData.link);
    data.append("image", image);

    try {
      setLoading(true);
      const res = await axios.post(
        "https://balajidryfruits.com/portfolio/post/add_project.php",
        data
      );
      console.log(res.data);
      

      setMessage("Project added successfully ✅");
      setFormData({ title: "", description: "", link: "" });
      setImage(null);
    } catch (err) {
      setMessage("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-zinc-900 p-8 rounded-2xl shadow-xl"
      >
        <h1 className="text-2xl font-bold text-white mb-6">
          Add Portfolio Project
        </h1>

        <input
          type="text"
          name="title"
          placeholder="Project Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full mb-4 px-4 py-2 rounded bg-zinc-800 text-white focus:outline-none"
        />

        <textarea
          name="description"
          placeholder="Project Description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full mb-4 px-4 py-2 rounded bg-zinc-800 text-white focus:outline-none"
        ></textarea>

        <input
          type="url"
          name="link"
          placeholder="Project Link"
          value={formData.link}
          onChange={handleChange}
          required
          className="w-full mb-4 px-4 py-2 rounded bg-zinc-800 text-white focus:outline-none"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
          className="w-full mb-4 text-white"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 transition py-2 rounded text-white font-semibold"
        >
          {loading ? "Uploading..." : "Save Project"}
        </button>

        {message && (
          <p className="mt-4 text-center text-sm text-gray-300">{message}</p>
        )}
      </form>
    </div>
  );
}
