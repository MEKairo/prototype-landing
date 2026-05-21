import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of GoogleGenAI client to avoid crashes if the key isn't provided yet
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key !== "") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("Gemini API Client initialized successfully.");
    } else {
      console.warn("GEMINI_API_KEY environment variable is not set. Working with highly polished rule-based synthesis.");
    }
  }
  return aiClient;
}

// Rule-based high-fidelity fallback when GEMINI_API_KEY is not defined
function generateFallbackSynthesis(data: any) {
  const {
    durationMinutes = 10,
    totalTaps = 80,
    peakShakeIntensity = 2.5,
    orientationTransitionsCount = 12,
    squeezePressureAvg = 3.5,
    vocalizationCount = 15,
    oralExplorationDuration = 90,
    colorMatches = ["Red", "Blue"]
  } = data;

  // Simple heuristic mapping
  let summary = "";
  let cogScore = 60 + Math.min(30, orientationTransitionsCount * 1.5);
  let motorScore = 55 + Math.min(35, (squeezePressureAvg * 4) + (totalTaps / 10));
  let sensoryScore = 50 + Math.min(45, (vocalizationCount * 1.5) + (oralExplorationDuration / 10));

  let cogLabel = "Basic Sensory Engagement";
  let cogDesc = "Your baby is showing focused interest in the play block's local state changes, mainly reacting to initial visual stimuli.";
  if (orientationTransitionsCount > 25) {
    cogLabel = "High-Curiosity Spatial Discovery";
    cogDesc = "Frequent physical flip-overs and position-changes indicate your child is consciously exploring cause-and-effect boundaries and spatial puzzle depth.";
  } else if (orientationTransitionsCount > 15) {
    cogLabel = "Active Pattern Problem-Solving";
    cogDesc = "Steady block rotations indicate focused, curious attempts to change face orientations and observe the color-light transformations.";
  }

  let motorLabel = "Refining Motor Grip";
  let motorDesc = "The squeezing habits suggest comfortable initial grasp strength. Tactile responses are still establishing rhythm.";
  if (squeezePressureAvg > 5.5) {
    motorLabel = "Advanced Grip & Isometric Strength";
    motorDesc = "Sustained high-pressure holds show strong forearm flexion and intentional power grasps, excellent for developing tactile fine-motor controls.";
  } else if (squeezePressureAvg > 3.0 && totalTaps > 100) {
    motorLabel = "High-Dexterity Rhythmic Tapping";
    motorDesc = "Frequent tap rhythms with moderated grip pressure highlight advanced finger-thumb isolation and hand-eye predictive motor response.";
  }

  let sensoryLabel = "Early Sensorimotor Mapping";
  let sensoryDesc = "Oral mouthing and moderate coos indicate exploratory sensing to construct internal structural and tactile awareness.";
  if (oralExplorationDuration > 120 && vocalizationCount > 25) {
    sensoryLabel = "Intense Speech-Sensory Synesthesia";
    sensoryDesc = "High moisture indicators and frequent vocal play during tactile manipulation suggest deep cognitive synthesis. Baby is combining oral texture analysis with pre-speech coos.";
  } else if (vocalizationCount > 20) {
    sensoryLabel = "Vocal-Acoustic Resonance Tracking";
    sensoryDesc = "Generous vocal babbling during play shows your baby is highly receptive to the sound frequencies emitted by the smart block.";
  }

  summary = `During this ${durationMinutes}-minute session, your child spent substantial time interacting with the smart block's ${colorMatches.join(" and ")} states. They engaged in ${totalTaps} distinct taps and recorded a peak physical shaking speed of ${peakShakeIntensity}G. Tactile sensors registered an average squeezable strength of ${squeezePressureAvg}N. This shows an energetic, interactive sequence of sensory engagement.`;

  const recommendations = [
    `Encourage spatial awareness by hiding the block under a soft swaddling cloth during play to trigger 'object permanence' searches.`,
    `To support refining fine-motor coordination, hand your baby visual toys of alternating weights to challenge their grip pressure adaptation.`,
    `Since they interacted strongly with ${colorMatches[0] || 'Yellow'} light phases, introduce blocks of complementary textures under natural afternoon lighting.`
  ];

  return {
    summary,
    cognitiveRating: { score: Math.round(cogScore), label: cogLabel, description: cogDesc },
    motorRating: { score: Math.round(motorScore), label: motorLabel, description: motorDesc },
    sensoryRating: { score: Math.round(sensoryScore), label: sensoryLabel, description: sensoryDesc },
    recommendations
  };
}

// API endpoint to synthesize black-box play telemetry
app.post("/api/synthesize", async (req, res) => {
  try {
    const playData = req.body;
    const ai = getAiClient();

    if (!ai) {
      // Return high-fidelity mock synthesis if Gemini is not set up yet
      const fallback = generateFallbackSynthesis(playData);
      return res.json({
        ...fallback,
        isDemoMode: true,
        message: "Simulated synthesis based on sensory formulas."
      });
    }

    // Format metrics into contextual prompt for AI
    const prompt = `
      You are an expert pediatric development specialist AI. We are building a companion app for parents of babies aged 3 to 18 months.
      The parents have a "smart black-box play block" that registers direct physical telemetry.
      
      Here is the telemetry payload from the baby's play session:
      - Duration: ${playData.durationMinutes} minutes
      - Tap/Beats Count: ${playData.totalTaps} hits
      - Maximum Gyroscope Shake Intensity: ${playData.peakShakeIntensity} Gs
      - Spatial Rotation/Orientation Changes: ${playData.orientationTransitionsCount} face changes
      - Squeeze Hold Strength Average: ${playData.squeezePressureAvg} Newtons
      - Vocal coos/laughter frequency: ${playData.vocalizationCount} sounds
      - Oral exploration/mouthing time: ${playData.oralExplorationDuration} seconds
      - Colors activated: ${playData.colorMatches ? playData.colorMatches.join(", ") : "None"}

      Please synthesize this physical sensor data into a deeply thoughtful, parent-understandable developmental assessment.
      Return the evaluation in structured JSON matching this exact schema:
      {
        "summary": "A warm, supportive, friendly 2-3 sentence overview description of how the play session looked and what it reveals about the baby's mood.",
        "cognitiveRating": {
          "score": integer between 40 and 99,
          "label": "Short descriptive clinical or developmental level (e.g. 'Spatial Orientation Journey', 'Curiosity Exploration')",
          "description": "2 sentences describing what their rotations and physical exploration means parent-wise."
        },
        "motorRating": {
          "score": integer between 40 and 99,
          "label": "Short developmental level (e.g. 'Bilateral Grip Refining', 'Rhythmic Dexterity Development')",
          "description": "2 sentences describing fine/gross motor grip feedback parsed from Newtons and taps."
        },
        "sensoryRating": {
          "score": integer between 40 and 99,
          "label": "Short sensory level (e.g. 'Oral Sound Mapping Synesthesia', 'Acoustic Interaction')",
          "description": "2 sentences describing saliva/oral sensing cues and babbling response integration."
        },
        "recommendations": [
          "1 specific developmental play tip designed to match current cognitive progress",
          "1 specific physical tip to challenge their gross/fine-motor limits",
          "1 sensory/social tip linking block play colors/noises to the parent's voice"
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["summary", "cognitiveRating", "motorRating", "sensoryRating", "recommendations"],
          properties: {
            summary: { type: Type.STRING },
            cognitiveRating: {
              type: Type.OBJECT,
              required: ["score", "label", "description"],
              properties: {
                score: { type: Type.INTEGER },
                label: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            },
            motorRating: {
              type: Type.OBJECT,
              required: ["score", "label", "description"],
              properties: {
                score: { type: Type.INTEGER },
                label: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            },
            sensoryRating: {
              type: Type.OBJECT,
              required: ["score", "label", "description"],
              properties: {
                score: { type: Type.INTEGER },
                label: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        },
        systemInstruction: "You are an encouraging, expert pediatric play consultant who translates dry numbers and Gs/Newtons into warm, action-oriented child progression maps."
      }
    });

    const parsedData = JSON.parse(response.text.trim());
    return res.json({
      ...parsedData,
      isDemoMode: false
    });

  } catch (error: any) {
    console.error("Synthesize API Error:", error);
    res.status(500).json({
      error: "Could not synthesize game logs. Performing automated fallback calculations.",
      details: error.message
    });
  }
});

// Setup Vite development server or serve static build files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite middleware for developers...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production static files from dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Toy Server booted successfully on http://0.0.0.0:${PORT}`);
  });
}

startServer();
