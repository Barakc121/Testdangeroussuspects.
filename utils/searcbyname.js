import input from "analiza-sync";
import fs from "node:fs/promises";
const url = "https://spies-test-server.vercel.app/people";

export async function searchByName(path) {
  const people = await fs.readFile(path, "utf-8");
  JSON.parse(people);
  let name = input("give a name for search");
  for (let index = 0; index < people.length; index++) {
    if (name === people[index]) {
      console.log(people);
      return;
    }
  }
  console.log("the man not here");
}
searchByName("./Transcriptions.json");
