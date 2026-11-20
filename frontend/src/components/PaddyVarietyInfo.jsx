
export default function PaddyVarietyInfo({ language = "en" }) {
  const content = {
    en: {
      title: "Understanding Paddy Varieties",
      common: "Common (Bold Rice)",
      commonInfo:
        "Generally refers to paddy with broader or thicker grains.",
      fine: "Fine (Thin Rice)",
      fineInfo:
        "Generally refers to paddy with finer or slender grains.",
      unknown: "Don't know your variety?",
      unknownInfo:
        "Choose Unknown to view the default Paddy market price.",
      note:
        "These are general farmer-friendly descriptions. Actual market classification depends on the variety and local market specifications."
    },
    te: {
      title: "వరి రకాల గురించి తెలుసుకోండి",
      common: "కామన్ (లావు బియ్యం)",
      commonInfo: "సాధారణంగా వెడల్పైన లేదా మందమైన గింజల వర్గాన్ని సూచిస్తుంది.",
      fine: "ఫైన్ (సన్న బియ్యం)",
      fineInfo: "సాధారణంగా సన్నని గింజల వర్గాన్ని సూచిస్తుంది.",
      unknown: "మీకు వరి రకం తెలియదా?",
      unknownInfo: "డిఫాల్ట్ వరి మార్కెట్ ధరను చూడటానికి తెలియదు ఎంపికను ఎంచుకోండి.",
      note:
        "ఇవి రైతుల సౌలభ్యం కోసం ఇచ్చిన సాధారణ వివరణలు. నిజమైన మార్కెట్ వర్గీకరణ పంట రకం మరియు స్థానిక మార్కెట్ ప్రమాణాలపై ఆధారపడి ఉంటుంది."
    }
  };

  const t = content[language] || content.en;

  return (
    <section className="bg-white rounded-xl shadow-sm border border-green-100 p-5 mt-6">
      <h3 className="text-xl font-bold text-green-900 mb-4">
        🌾 {t.title}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-green-50 rounded-lg p-4">
          <h4 className="font-bold text-green-800">
            {t.common}
          </h4>
          <p className="text-sm text-gray-600 mt-2">
            {t.commonInfo}
          </p>
        </div>

        <div className="bg-yellow-50 rounded-lg p-4">
          <h4 className="font-bold text-yellow-800">
            {t.fine}
          </h4>
          <p className="text-sm text-gray-600 mt-2">
            {t.fineInfo}
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <h4 className="font-bold text-blue-800">
            {t.unknown}
          </h4>
          <p className="text-sm text-gray-600 mt-2">
            {t.unknownInfo}
          </p>
        </div>

      </div>

      <p className="text-xs text-gray-500 mt-4">
        {t.note}
      </p>
    </section>
  );
}
