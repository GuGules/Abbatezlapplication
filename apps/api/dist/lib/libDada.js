"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.incrementUserCounter = incrementUserCounter;
const node_fs_1 = __importDefault(require("node:fs"));
function incrementUserCounter() {
    let counter = 0;
    if (!node_fs_1.default.existsSync("data"))
        node_fs_1.default.mkdirSync("data");
    if (node_fs_1.default.existsSync("data/counter.json"))
        counter = JSON.parse(node_fs_1.default.readFileSync("data/counter.json").toString()).counter;
    counter += 1;
    node_fs_1.default.writeFileSync("data/counter.json", JSON.stringify({ counter }));
    return counter;
}
//# sourceMappingURL=libDada.js.map