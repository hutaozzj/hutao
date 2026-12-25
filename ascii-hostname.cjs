const os = require("os");
const original = os.hostname;
os.hostname = () => original().normalize("NFKD").replace(/[^\x20-\x7e]/g, "");