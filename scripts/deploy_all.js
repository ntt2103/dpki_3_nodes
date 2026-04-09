const fs = require("fs");
const path = require("path");
const rootDir = path.join(__dirname, "..");
const { Web3 } = require(path.join(rootDir, "client", "node_modules", "web3"));
const artifactPath = path.join(rootDir, "build", "contracts", "CertRegistry.json");
const envPath = path.join(rootDir, ".env");
const htmlPath = path.join(rootDir, "client", "index.html");
const urls = [
  "http://127.0.0.1:8545",
  "http://127.0.0.1:8546",
  "http://127.0.0.1:8547",
];

async function deployTo(url, artifact) {
  const web3 = new Web3(url);
  const accounts = await web3.eth.getAccounts();
  const contract = new web3.eth.Contract(artifact.abi);
  const deployed = await contract
    .deploy({ data: artifact.bytecode })
    .send({ from: accounts[0], gas: 5_000_000 });

  const chainId = (await web3.eth.getChainId()).toString();
  artifact.networks = artifact.networks || {};
  artifact.networks[chainId] = {
    address: deployed.options.address,
    transactionHash: "",
  };

  return {
    url,
    chainId,
    address: deployed.options.address,
  };
}

async function main() {
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  const results = [];

  for (const url of urls) {
    results.push(await deployTo(url, artifact));
  }

  const lastAddress = results[results.length - 1].address;
  fs.writeFileSync(artifactPath, JSON.stringify(artifact, null, 2));
  fs.writeFileSync(envPath, `CONTRACT_ADDRESS=${lastAddress}`);

  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, "utf8").replace(
      /const CONTRACT_ADDRESS = "0x[a-fA-F0-9]{40}";/g,
      `const CONTRACT_ADDRESS = "${lastAddress}";`
    );
    fs.writeFileSync(htmlPath, html);
  }

  for (const result of results) {
    console.log(`${result.url} -> ${result.address} (chain ${result.chainId})`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
