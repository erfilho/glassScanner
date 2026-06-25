import Tesseract from "tesseract.js";

export async function recognizeText(image: string) {
  const result = await Tesseract.recognize(image, "eng");

  return result.data.text;
}
