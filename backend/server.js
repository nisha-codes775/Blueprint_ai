import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { extractIntent } from "./pipeline/intentExtractor.js";
import { generateArchitecture } from "./pipeline/architect.js";
import { validateArchitecture } from "./pipeline/validator.js";
import { repairArchitecture } from "./pipeline/repairEngine.js";
import { generateRuntime } from "./pipeline/runtime.js";
import {
  trackMetrics,
  getMetrics
} from "./pipeline/metrics.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {

  console.log("REQUEST HIT:", req.method, req.url);

  next();

});

app.get("/", (req, res) => {
  res.json({
    message: "BlueprintAI backend running"
  });
});
app.get("/metrics", (req, res) => {

  res.json(getMetrics());

});

app.post("/generate-intent", async (req, res) => {

  try {

    if (!req.body) {
      return res.status(400).json({
        error: "Request body missing"
      });
    }

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt is required"
      });
    }

    const result = await extractIntent(prompt);

    res.json(result);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Intent extraction failed"
    });
  }

});

app.post("/generate-architecture", async (req, res) => {

  const startTime = Date.now();

  try {

    const { prompt } = req.body;

    const intent = await extractIntent(prompt);

    let architecture = generateArchitecture(intent);

    let validation = validateArchitecture(architecture);

    let repaired = false;



    // REPAIR INVALID STRUCTURE

    if (!validation.valid) {

      architecture = repairArchitecture(architecture);

      validation = validateArchitecture(architecture);

      repaired = true;

    }



    // GENERATE RUNTIME

    const runtime = generateRuntime(architecture);



    // LATENCY

    const latency = Date.now() - startTime;



    // TRACK METRICS

    trackMetrics({

      success: validation.valid,

      repaired,

      latency

    });



    res.json({

      intent,

      architecture,

      validation,

      repaired,

      runtime,

      latency: `${latency}ms`

    });

  } catch (error) {

    console.log(error);



    const latency = Date.now() - startTime;



    trackMetrics({

      success: false,

      repaired: false,

      latency

    });



    res.status(500).json({
      error: "Architecture generation failed"
    });

  }

});
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});