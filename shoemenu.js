import input from "analiza-sync"
// import findDangerousPeople from "./utils/findDangerousPeople.js"
import {getPeople} from "./utils/getpeople.js"
import { searchByName } from "./utils/searcbyname.js"
import  {getTranscriptions}  from "./utils/getTranscriptions.js"
import {searchByAge} from "./utils/searchByAge.js"



console.log("welcome !")

async function menu() {


  let choise = input(`
1. GetPeopleList
2. Get Call Records / Transcriptions
3. Search People by Name
4. Search People by Age
5. Find Dangerous People1
0. Exit
Choose option: `);
  switch (choise) {
    case "1":
      await getPeople();
      break;
    case "2":
      await getTranscriptions();
      break;
    case "3":
      await searchByName();
      break;
    case "4":
      await searchByAge();
      break;
    case "5":
      await findDangerousPeople();
      break;
    case "6":
      await getPeople();
      return;
      break;
    default:
      console.log("not category here");
  }
}
menu()
