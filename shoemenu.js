
console.log("welcome !")

async function menu() {
  console.log(`
1. GetPeopleList
2. Get Call Records / Transcriptions
3. Search People by Name
4. Search People by Age
5. Find Dangerous People
0. Exit
`);

  const choise = await ask("Choose option: ");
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
