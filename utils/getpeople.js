// import fs from "./node.fs/promises/"


const response = await fetch("https://spies-test-server.vercel.app/people")
async function getpeople() {
    const data = await response.text()
    const people=data
console.log(people)


}
getpeople()