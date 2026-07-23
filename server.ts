import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "ArreglaTodo IA API" });
  });

  // AI Repair Analysis Endpoint
  app.post("/api/repair-ai", async (req, res) => {
    try {
      const { prompt, category = "General" } = req.body;

      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "El problema es obligatorio." });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Actúa como el motor de IA de ArreglaTodo IA. El usuario describe el siguiente problema de reparación en la categoría "${category}":
"${prompt}"

Genera una respuesta en JSON estructurado estrictamente sin sintaxis markdown adicional fuera del bloque JSON.
El JSON debe seguir esta estructura exacta:
{
  "diagnosis": "Un diagnóstico técnico conciso y profesional pero fácil de entender (2 oraciones máximo)",
  "estimatedTime": "ej. 20 - 35 minutos",
  "difficulty": "Fácil" | "Intermedio" | "Avanzado",
  "estimatedSavings": "ej. $90 - $180 USD (vs técnico)",
  "safetyAlerts": ["Alerta de seguridad 1 con icono o advertencia clara", "Alerta de seguridad 2"],
  "materialsNeeded": [
    { "item": "Nombre de herramienta/material", "optional": false },
    { "item": "Herramienta secundaria", "optional": true }
  ],
  "steps": [
    {
      "stepNumber": 1,
      "title": "Título del paso 1",
      "description": "Instrucción clara, precisa y directa paso a paso.",
      "tip": "Consejo experto rápido"
    },
    {
      "stepNumber": 2,
      "title": "Título del paso 2",
      "description": "Instrucción detallada para solucionar el problema.",
      "tip": "Tip de seguridad o verificación"
    },
    {
      "stepNumber": 3,
      "title": "Título del paso 3",
      "description": "Prueba final de funcionamiento y reacondicionamiento.",
      "tip": "Mantenimiento preventivo futuro"
    }
  ]
}`
                  }
                ]
              }
            ]
          });

          const rawText = response.text || "";
          const jsonMatch = rawText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return res.json({ success: true, result: parsed });
          }
        } catch (geminiError) {
          console.warn("Gemini API call error, falling back to smart simulation:", geminiError);
        }
      }

      // Smart realistic fallback
      const mockResult = getSmartMockResponse(prompt, category);
      return res.json({ success: true, result: mockResult, simulated: true });
    } catch (err: any) {
      console.error("Error in repair-ai route:", err);
      res.status(500).json({ error: "Error procesando el análisis con IA." });
    }
  });

  // Serve static / Vite in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 ArreglaTodo IA Server running on http://0.0.0.0:${PORT}`);
  });
}

function getSmartMockResponse(prompt: string, category: string) {
  const p = prompt.toLowerCase();
  
  if (p.includes("lavadora") || p.includes("centrifuga") || p.includes("agua") || p.includes("electrodoméstico") || p.includes("fuga")) {
    return {
      diagnosis: "Procedimiento para identificar y sellar la fuente de una fuga de agua en la parte inferior de una lavadora doméstica.",
      estimatedTime: "60 a 90 minutos",
      difficulty: "Medio",
      riskLevel: "Riesgo medio",
      estimatedSavings: "$120 - $200 USD (Costo técnico evitado)",
      mandatorySafetyChecklist: [
        "He desconectado el enchufe de la lavadora de la toma de corriente",
        "He retirado toda la ropa del tambor para reducir el peso",
        "He despejado el área de trabajo para evitar resbalones"
      ],
      safetyAlerts: [
        "Desconecta siempre el cable eléctrico antes de manipular componentes internos.",
        "Cierra las llaves de paso de agua para evitar derrame accidental."
      ],
      toolsNeeded: [
        "Destornillador punta cruz (Phillips)",
        "Alicates de presión",
        "Linterna LED",
        "Llave inglesa"
      ],
      materialsNeeded: [
        { item: "Abrazaderas metálicas nuevas", optional: false },
        { item: "Sellador de silicona para juntas", optional: true },
        { item: "Paño de limpieza", optional: false }
      ],
      steps: [
        {
          stepNumber: 1,
          title: "Inspección de mangueras de entrada",
          description: "Retira la lavadora de su lugar y revisa las mangueras de conexión trasera para verificar que las gomas de sellado no estén resecas o dañadas.",
          tip: "Si la manguera está rígida o agrietada, cámbiala por una nueva de la medida estándar chilena (3/4 pulgada)."
        },
        {
          stepNumber: 2,
          title: "Revisión del filtro de drenaje",
          description: "Abre la escotilla inferior de la lavadora, desenrosca el tapón del filtro y remueve monedas, objetos atrapados o acumulación de pelusa que impida el libre paso de agua.",
          tip: "Mantén un recipiente plano abajo al desenroscar el filtro para atrapar el agua acumulada."
        },
        {
          stepNumber: 3,
          title: "Verificación de la bomba de drenaje y abrazaderas",
          description: "Inspecciona las abrazaderas metálicas que unen la tina con la bomba. Reemplaza cualquier abrazadera sulfatada o floja.",
          tip: "Si la bomba gotea por el eje central, requiere cambio inmediato del conjunto."
        }
      ],
      howToVerify: "Realiza un ciclo de lavado corto (solo agua, sin ropa) y observa la parte inferior con una linterna para confirmar que no haya rastro de humedad o goteo tras el centrifugado.",
      commonErrors: [
        "No limpiar el filtro de drenaje correctamente",
        "Reutilizar abrazaderas oxidadas",
        "No asegurar bien la rosca de la manguera de entrada"
      ],
      whenToCallPro: "Si tras revisar mangueras, filtro y bomba la fuga persiste o proviene del interior del tambor o del rodamiento principal, contacta a un servicio técnico certificado, ya que requiere herramientas especializadas y desarme mayor."
    };
  }

  return {
    diagnosis: `Procedimiento de diagnóstico guiado para ${prompt} (${category}).`,
    estimatedTime: "30 a 60 minutos",
    difficulty: "Medio",
    riskLevel: "Riesgo medio",
    estimatedSavings: "$90 - $180 USD",
    mandatorySafetyChecklist: [
      "He desconectado la fuente de energía / alimentación principal",
      "He despejado el área de trabajo y colocado protección",
      "Tengo a mano las herramientas necesarias"
    ],
    safetyAlerts: [
      "Asegúrate de cortar la fuente de alimentación antes de empezar.",
      "Utiliza equipo de protección personal."
    ],
    toolsNeeded: [
      "Juego de destornilladores",
      "Linterna de inspección",
      "Guantes de seguridad"
    ],
    materialsNeeded: [
      { item: "Kit de repuesto básico", optional: false },
      { item: "Cinta aislante o selladora", optional: true }
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Aislamiento y preparación de la zona",
        description: `Inspecciona visualmente el área afectada por "${prompt}". Prepara las herramientas y el área iluminada.`,
        tip: "Toma una foto previa del cableado o encaje para recordar su posición."
      },
      {
        stepNumber: 2,
        title: "Ejecución de la reparación paso a paso",
        description: "Sigue las instrucciones específicas para desarmar, limpiar o sustituir el componente dañado.",
        tip: "Verifica que cada pieza vuelva a encajar con presión uniforme."
      },
      {
        stepNumber: 3,
        title: "Prueba final de funcionamiento",
        description: "Reestablece los suministros y ejecuta un ciclo de prueba asistido para confirmar resolución total.",
        tip: "Guarda este diagnóstico en tus Favoritos."
      }
    ],
    howToVerify: "Realiza una prueba corta de funcionamiento para comprobar que el problema se solucionó sin ruidos, fugas ni fallas.",
    commonErrors: [
      "Forzar fijaciones de plástico o roscas",
      "Saltarse el paso de desconexión eléctrica o de suministro"
    ],
    whenToCallPro: "Si el componente requiere soldadura especial o intervención de alto riesgo eléctrico/mecánico, solicita asistencia con un técnico homologado."
  };
}

startServer();
