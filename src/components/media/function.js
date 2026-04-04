import { MAX_SIZE, SUPPORTED_TYPES } from "../../utils/constant";

export const validateFile = (file) => {
  if (!file) return "No File Selected";

  if (file.size > MAX_SIZE) {
    return "File size exceeds the maximum limit of 2MB";
  }

  const allTypes = [
    ...SUPPORTED_TYPES.IMAGE,
    ...SUPPORTED_TYPES.XML,
    ...SUPPORTED_TYPES.PDF,
  ];

  if (!allTypes.includes(file.type)) {
    return "Unsupported file type. Please select a valid file.";
  }

  return null;
};

export const readImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject("Error reading file");
    reader.readAsDataURL(file);
  });
};

export const readXML = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      const parser = new DOMParser();
      const xmlDoc = parser.parserFromString(reader.result, "application/xml");

      const error = xmlDoc.getElementByTagName("parsererror");
      if (error.length) {
        reject("Error parsing XML");
        return;
      }

      const root = xmlDoc.getElementByTagName("config")[0];
      if (!root) {
        reject("Invalid XML structure: Missing <config> root element");
        return;
      }

      resolve(xmlDoc);
    };

    reader.readAsText(file);
  });
};
