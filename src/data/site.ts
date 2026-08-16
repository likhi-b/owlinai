export const site = {
  name: "owlin ai",
  motto: "Insight. Intelligence. Impact.",
  // Shown to visitors if the form submission fails, so it must be real.
  email: "owlinaisupport@gmail.com",
};

/**
 * Where the enquiry form POSTs. Defaults to the project's Formspree form, so
 * no environment variable is needed for a normal deploy; set VITE_FORM_ENDPOINT
 * to override it (a staging form, or a different provider entirely).
 */
export const formEndpoint =
  import.meta.env.VITE_FORM_ENDPOINT || "https://formspree.io/f/xljrwykj";

export const navLinks = [{ id: "services", label: "Services" }];

export type Service = {
  numeral: string;
  title: string;
  blurb: string;
};

export const services: Service[] = [
  {
    numeral: "I",
    title: "LLM & GenAI engineering",
    blurb:
      "Domain-specific models built from open weights through instruction tuning, LoRA/QLoRA adapters and preference alignment.",
  },
  {
    numeral: "II",
    title: "RAG & semantic search",
    blurb:
      "Retrieval systems that actually retrieve — vector stores, hybrid ranking and grounded generation over your private corpora.",
  },
  {
    numeral: "III",
    title: "Speech AI & voice agents",
    blurb:
      "End-to-end voice pipelines: Whisper-based ASR, spoken language understanding, intent classification and TTS.",
  },
  {
    numeral: "IV",
    title: "Multilingual NLP & translation",
    blurb:
      "Neural machine translation for low-resource languages, with BLEU-backed evaluation rather than vibes.",
  },
  {
    numeral: "V",
    title: "Inference & edge optimisation",
    blurb:
      "vLLM and PagedAttention on the server; quantisation, distillation and TFLite runtimes on the device.",
  },
  {
    numeral: "VI",
    title: "MLOps & evaluation",
    blurb:
      "Versioned data, automated evaluation harnesses, CI/CD quality gates and live monitoring after launch.",
  },
];

export const topics = [
  "LLM / GenAI engineering",
  "RAG & semantic search",
  "Speech AI & voice agents",
  "Multilingual NLP / translation",
  "Inference & edge optimisation",
  "MLOps & evaluation",
  "Not sure yet",
];
