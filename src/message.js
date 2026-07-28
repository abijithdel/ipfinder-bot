const ipInfoMessage = (data) => {
  const maps = `https://www.google.com/maps?q=${data.latitude},${data.longitude}`;

  const message = `
    🌍 *IP Information*

    ━━━━━━━━━━━━━━━━━━

    🖥 *IP Address:* \`${data.ip}\`
    🌐 *Version:* ${data.version}
    📡 *Network:* \`${data.network}\`

    📍 *Location*
    • City: ${data.city}
    • Region: ${data.region} (${data.region_code})
    • Country: ${data.country_name} 🇮🇳
    • Postal Code: ${data.postal}

    🛰 *Coordinates*
    • Latitude: \`${data.latitude}\`
    • Longitude: \`${data.longitude}\`

    🗺 *Google Maps*
    ${maps}

    🏢 *ISP Information*
    • ASN: \`${data.asn}\`
    • Provider: ${data.org}

    🕒 *Timezone*
    • ${data.timezone}
    • UTC Offset: ${data.utc_offset}
 
    💰 *Country Details*
    • Currency: ${data.currency} (${data.currency_name})
    • Calling Code: ${data.country_calling_code}
    • Capital: ${data.country_capital}

    ━━━━━━━━━━━━━━━━━━

    ℹ️ *Powered by IPInfo*
    `;
    return message;
};

module .exports = { ipInfoMessage }
