import { getAllUsers } from "./users.js";
import { saveQRCodeToFile } from "./qr-encoder.js";

const arrOfAllUsers = await getAllUsers();

const newArrForQrs = arrOfAllUsers.map((item) => {
  let path;
  let data;

  path = `../public/qr-codes/${item.pocket}-${item.flat_number}.png`;
  data = item.uid;
  return { path, data };
});

for (const item of newArrForQrs) {
  saveQRCodeToFile(item.data, item.path);
}
