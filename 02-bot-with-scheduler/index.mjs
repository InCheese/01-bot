import token from "../token.mjs";

let offset = 0;

setInterval(async () => {
    const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates?offset=${offset}`);
    const data = await response.json();

    for (const update of data.result) {
      console.log(JSON.stringify(update, null, 2));
      offset = update.update_id + 1;
    }
}, 10000)