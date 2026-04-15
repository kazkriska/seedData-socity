import { createUser } from "./users.js";

for (let i = 29; i <= 84; i++) {
  await createUser({
    pocket: "E",
    flat_number: i,
  });
}
