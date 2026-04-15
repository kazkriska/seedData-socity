import QRCode from "qrcode";
import fs from "fs";
import path from "path";

/**
 * Saves a QR code PNG to disk
 * @param {Object} data - object to encode
 * @param {string} filePath - full file path (e.g. ./public/qrs/user1.png)
 */
export async function saveQRCodeToFile(data, filePath) {
  try {
    const jsonString = JSON.stringify(data);

    // Ensure directory exists
    const dir = path.dirname(filePath);
    fs.mkdirSync(dir, { recursive: true });

    // Generate and save PNG
    await QRCode.toFile(filePath, jsonString, {
      type: "png",
      errorCorrectionLevel: "H",
      width: 300,
      margin: 2,
    });

    console.log("QR saved at:", filePath);
  } catch (err) {
    console.error("Error saving QR:", err);
  }
}
