import QRCode from "qrcode";
const url = new URL(process.argv[2]);
for (const ext of ["png", "svg"])
  await QRCode.toFile("tour-qr." + ext, url.href, { width: 900, margin: 4 });
