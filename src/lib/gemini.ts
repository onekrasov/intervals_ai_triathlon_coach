import {GoogleGenAI} from '@google/genai'

export class GeminiClient {
  private model: string = 'gemini-2.5-pro'
  private ai: GoogleGenAI

  constructor(
    apiKey: string,
  ) {
    this.ai = new GoogleGenAI({apiKey})
  }

  async sendRequest(prompt: string): Promise<string> {
    console.log('Making request to Gemini API...')

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
    })

    return response.text || ''
  }
}