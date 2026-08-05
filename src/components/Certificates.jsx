function Certificates() {
  const certificates = [
    {
      title: "Research Assistant Certificate",
      organization: "Institute for Advanced Research (IAR), UIU",
    },
    {
      title: "Software Development Internship",
      organization: "Edusoft Consultants Limited",
    },
    {
      title: "ICTIS 2025 Conference presentation ",
      organization: "Cornell University, New York, USA",
    },
    {
      title: "Springer Publication",
      organization: "First Author - ICTIS 2025 Proceedings",
    },
    {
      title: "2nd Runner-Up Award",
      organization: "Academic Achievement",
    },
  ];

  return (
    <section id="certificates" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Certificates
          </h2>

          <p className="text-gray-600 mt-4">
            Professional certifications, awards and recognitions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {certificates.map((item, index) => (
            <div
              key={index}
              className="bg-slate-100 rounded-xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              <h3 className="text-2xl font-bold text-cyan-600">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-700">
                {item.organization}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certificates;