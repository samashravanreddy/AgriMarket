
function CropDetails({ crop, details, onClose }) {
  if (!crop) return null;

  if (!details) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
        <div className="rounded-xl bg-white p-6">
          <p>Crop details are not available.</p>
          <button
            onClick={onClose}
            className="mt-4 rounded-lg bg-green-700 px-4 py-2 text-white"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl sm:p-8">

        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-green-800">
              {details.name || crop.name}
            </h2>
            <p className="text-gray-500">
              {details.telugu || crop.telugu}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-2 text-xl text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        <p className="mb-5 text-gray-700">
          {details.description || crop.description || "No description available."}
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-green-50 p-3">
            <p className="text-sm text-gray-500">Crop duration</p>
            <p className="font-semibold">{details.duration || "Not available"}</p>
          </div>

          <div className="rounded-lg bg-green-50 p-3">
            <p className="text-sm text-gray-500">Water requirement</p>
            <p className="font-semibold">
              {details.waterRequirement || "Not available"}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="mb-2 font-bold text-gray-800">Suitable seasons</h3>
          <ul className="list-inside list-disc text-gray-700">
            {(details.seasons || []).map((season, index) => (
              <li key={index}>{season}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <h3 className="mb-2 font-bold text-gray-800">Suitable soils</h3>
          <ul className="list-inside list-disc text-gray-700">
            {(details.soils || []).map((soil, index) => (
              <li key={index}>{soil}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <h3 className="mb-2 font-bold text-gray-800">Cultivation tips</h3>
          <ul className="list-inside list-disc space-y-1 text-gray-700">
            {(details.tips || []).map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>

        <p className="mt-5 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
          These are general reference details. Actual crop duration,
          water needs and cultivation practices depend on local
          varieties, soil and farming conditions. Consult local
          agricultural officers before making cultivation decisions.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default CropDetails;
