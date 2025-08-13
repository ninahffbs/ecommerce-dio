import prompt from "prompt";
import promptQRCode from "../../src/prompts/prompt-qrcode.js";
import handle from "./handle.js";

async function createQRCode(){
    prompt.get(promptQRCode, handle);
    prompt.start();
}

export default createQRCode;