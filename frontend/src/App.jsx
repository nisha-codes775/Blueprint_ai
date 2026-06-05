import { useState } from "react";
import axios from "axios";
import SectionCard from "./components/SectionCard";

function App() {

  const [prompt, setPrompt] = useState("");

  const [result, setResult] = useState(null);

  const [metrics, setMetrics] = useState(null);

  const [loading, setLoading] = useState(false);



  const generateArchitecture = async () => {

    try {

      setLoading(true);

      const response = await axios.post(
        "https://blueprint-ai-azwh.onrender.com/generate-architecture",
        { prompt }
      );

      setResult(response.data);

      const metricsResponse = await axios.get(
       "https://blueprint-ai-azwh.onrender.com/metrics"
      );

      setMetrics(metricsResponse.data);

    } catch (error) {

      console.log(error);

      alert("Generation failed");

    } finally {

      setLoading(false);

    }

  };



  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">

      <div className="max-w-7xl mx-auto space-y-8">

        {/* HERO */}

        <div>

          <h1 className="text-5xl font-black text-gray-900">
            BlueprintAI
          </h1>

          <p className="text-gray-600 mt-2 text-lg">
            AI-powered software architecture generator
          </p>

        </div>



        {/* INPUT */}

        <SectionCard title="Describe Your App">

          <textarea
            className="w-full h-40 p-4 rounded-xl border border-gray-300 bg-white"
            placeholder="Build a CRM with login, dashboard and payments..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button
            onClick={generateArchitecture}
            className="mt-4 bg-black hover:bg-gray-800 transition text-white px-6 py-3 rounded-xl"
          >
            {loading
              ? "Generating Architecture..."
              : "Generate Blueprint"}
          </button>

        </SectionCard>



        {result && (

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* FEATURES */}

            <SectionCard title="Features">

              <div className="flex flex-wrap gap-3">

                {result.intent.features.map((feature, index) => (

                  <div
                    key={index}
                    className="bg-black text-white px-4 py-2 rounded-full"
                  >
                    {feature}
                  </div>

                ))}

              </div>

            </SectionCard>



            {/* ROLES */}

            <SectionCard title="Roles">

              <div className="space-y-3">

                {result.architecture.roles.map((role, index) => (

                  <div
                    key={index}
                    className="p-3 bg-gray-100 rounded-xl"
                  >
                    {role}
                  </div>

                ))}

              </div>

            </SectionCard>



            {/* DATABASE */}

            <SectionCard title="Database Tables">

              <div className="space-y-4">

                {result.architecture.databaseTables.map((table, index) => (

                  <div
                    key={index}
                    className="border rounded-xl p-4"
                  >

                    <h3 className="font-bold text-lg mb-2">
                      {table.table}
                    </h3>

                    <div className="flex flex-wrap gap-2">

                      {table.fields.map((field, idx) => (

                        <span
                          key={idx}
                          className="bg-gray-200 px-3 py-1 rounded-full text-sm"
                        >
                          {field}
                        </span>

                      ))}

                    </div>

                  </div>

                ))}

              </div>

            </SectionCard>



            {/* API ROUTES */}

            <SectionCard title="API Routes">

              <div className="space-y-4">

                {result.architecture.apiRoutes.map((route, index) => (

                  <div
                    key={index}
                    className="border rounded-xl p-4"
                  >

                    <div className="flex justify-between">

                      <h3 className="font-semibold">
                        {route.route}
                      </h3>

                      <span className="bg-black text-white px-3 py-1 rounded-full text-sm">
                        {route.method}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            </SectionCard>



            {/* PERMISSIONS */}

            <SectionCard title="Permissions">

              <div className="space-y-4">

                {Object.entries(
                  result.architecture.authSystem.roles
                ).map(([role, permissions], index) => (

                  <div
                    key={index}
                    className="border rounded-xl p-4"
                  >

                    <h3 className="font-bold capitalize mb-2">
                      {role}
                    </h3>

                    <div className="flex flex-wrap gap-2">

                      {permissions.map((permission, idx) => (

                        <span
                          key={idx}
                          className="bg-gray-200 px-3 py-1 rounded-full text-sm"
                        >
                          {permission}
                        </span>

                      ))}

                    </div>

                  </div>

                ))}

              </div>

            </SectionCard>



            {/* PREMIUM FEATURES */}

            <SectionCard title="Premium Features">

              <div className="space-y-3">

                {result.architecture.businessLogic.premiumFeatures.map(
                  (feature, index) => (

                    <div
                      key={index}
                      className="bg-yellow-100 border border-yellow-300 p-3 rounded-xl"
                    >
                      ⭐ {feature}
                    </div>

                  )
                )}

              </div>

            </SectionCard>



            {/* METRICS */}

            {metrics && (

              <SectionCard title="System Metrics">

                <div className="grid grid-cols-2 gap-4">

                  <div className="bg-gray-100 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">
                      Requests
                    </p>

                    <h3 className="text-2xl font-bold">
                      {metrics.totalRequests}
                    </h3>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">
                      Success Rate
                    </p>

                    <h3 className="text-2xl font-bold">
                      {metrics.successRate}
                    </h3>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">
                      Avg Latency
                    </p>

                    <h3 className="text-2xl font-bold">
                      {metrics.avgLatency}ms
                    </h3>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">
                      Repairs
                    </p>

                    <h3 className="text-2xl font-bold">
                      {metrics.repairedResponses}
                    </h3>
                  </div>

                </div>

              </SectionCard>

            )}

          </div>

        )}

      </div>

    </div>

  );

}

export default App;