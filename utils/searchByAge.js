import input from "analiza-sync";
import fs from "node:fs/promises";
const url = "https://spies-test-server.vercel.app/people";

export async function searchByName(path) {
  const people = await fs.readFile(path, "utf-8");
  JSON.parse(people);
  let age =input("give a age for search")
  for (let index = 0; index < people.length; index++) {
    if (age === people[index]) {
      console.log(people);
      return;
    }
  }
  console.log("the age  not found");
}
searchByName("./Transcriptions.json");

