import { hashPrompt } from "@bolete/engine";
import promptText from "../../prompts/contradiction-v1.md?raw";

export const PROMPT_ID = "contradiction-v1";
export const promptHash = (): Promise<string> => hashPrompt(promptText);
