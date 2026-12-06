import token from "../token.mjs";

const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
const data = await response.json();

for (const update of data.result) {
  console.log(JSON.stringify(update, null, 2));
}
