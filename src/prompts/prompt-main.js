import chalk from "chalk";

const mainPrompt = [
    {
        name: "select",
        description: chalk.yellow("escolha a ferramenta (1 - QR CODE ou 2 - PASSWORD)"),
        pattern: /^[1-2]+$/,
        message: chalk.red("escolha apenas entre 1 ou 2"),
        required: true
    },
];

export default mainPrompt;