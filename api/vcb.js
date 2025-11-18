export default async function handler(req, res) {
  try {
    const response = await fetch(
      "https://portal.vietcombank.com.vn/Usercontrols/TVPortal.TyGia/pXML.aspx?b=10",
      {
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      }
    );

    const xml = await response.text();

    res.setHeader("Content-Type", "application/xml");
    res.status(200).send(xml);

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
