import { useEffect, useState } from "react";
import DataImage from "./data";
import { listTools, listProyek } from "./data";

function App() {
  const [bio, setBio] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/biodata")
      .then((res) => res.json())
      .then((data) => setBio(data))
      .catch((err) => console.error("Gagal memuat biodata:", err));
  }, []);

  if (!bio) return <p className="text-white p-10">Memuat data biodata...</p>;

  return (
    <>
      <div
        id="hero"
        className="hero grid grid-cols-1 xl:grid-cols-2 items-center pt-10 gap-6 xl:gap-0 text-white"
      >
        <div>
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="Hero"
              className="w-10 rounded-md"
            />
            <q>Desain yang indah, lahir dari ketekunan. 😊</q>
          </div>

          <h1 className="text-5xl font-bold mb-6">Hi, Saya {bio.nama}</h1>
          <p className="text-base leading-loose mb-6 opacity-70">
            Saya berasal dari {bio.asal}, merupakan mahasiswa Program Studi{" "}
            <b>{bio.studi}</b> di {bio.fakultas}. Saya memiliki ketertarikan
            pada {bio.ketertarikan.join(" dan ")}. Tools favorit saya adalah{" "}
            {bio.tools_favorit.join(" dan ")}.
          </p>

          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href="#"
              className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600 transition"
            >
              Download CV <i className="ri-download-line"></i>
            </a>
            <a
              href="#proyek"
              className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600 transition"
            >
              Lihat Proyek <i className="ri-arrow-down-line ri-lg"></i>
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={DataImage.HeroImage}
            alt="Hero Image"
            className="w-[500px] md:ml-auto rounded-2xl"
          />
        </div>
      </div>

      {/* Tools */}
      <div id="tools" className="tools mt-32 text-white">
        <h1 className="text-4xl font-bold mb-4">Tools yang dipakai</h1>
        <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:3/4 w-full text-base leading-loose opacity-50">
          Berikut ini beberapa tools yang biasa saya pakai untuk pembuatan
          desain:
        </p>

        <div className="tools-box mt-14 grid md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4">
          {listTools.map((tool) => (
            <div
              key={tool.id}
              className="flex items-center gap-3 p-4 border border-zinc-700 rounded-xl hover:bg-zinc-800 group"
            >
              <img
                src={tool.gambar}
                alt={tool.nama}
                className="w-14 h-14 bg-zinc-900 p-2 rounded-lg group-hover:bg-zinc-900"
              />
              <div>
                <h4 className="font-bold">{tool.nama}</h4>
                <p className="opacity-50">{tool.ket}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Proyek */}
      <div id="proyek" className="proyek mt-32 py-10 text-white">
        <h1 className="text-center text-4xl font-bold mb-2">Proyek</h1>
        <p className="text-base leading-loose text-center opacity-50 mb-14">
          Berikut ini beberapa proyek yang telah saya buat:
        </p>

        <div className="proyek-box grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="p-5 bg-zinc-800 rounded-xl hover:bg-zinc-700 transition duration-300"
            >
              <img
                src={proyek.gambar}
                alt={proyek.nama}
                className="w-full h-52 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold mb-2">{proyek.nama}</h3>
              <p className="text-sm opacity-70 mb-4">{proyek.desk}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
