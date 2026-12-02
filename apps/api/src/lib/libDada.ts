import fs from "node:fs";

export function incrementUserCounter(){
    let counter:number = 0;

    if (!fs.existsSync("data")) fs.mkdirSync("data");

    if (fs.existsSync("data/counter.json")) counter = JSON.parse(fs.readFileSync("data/counter.json").toString()).counter;

    counter += 1;

    fs.writeFileSync("data/counter.json", JSON.stringify({counter}))

    return counter
}