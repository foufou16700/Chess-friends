export default {
  async fetch(request, env) {
    const baseAssetUrl = "https://raw.githubusercontent.com/USERNAME/REPO_NAME/main/assets";

    const gifts = [
      { id: 1, name: "زهرة صغيرة", price: 3, emoji: "🌸", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 2, name: "وردة", price: 6, emoji: "🌹", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 3, name: "قلب لطيف", price: 9, emoji: "🩷", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 4, name: "كأس قهوة", price: 12, emoji: "☕", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 5, name: "قبلة سريعة", price: 15, emoji: "💋", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 6, name: "بالون ملون", price: 18, emoji: "🎈", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 7, name: "شوكولاتة", price: 21, emoji: "🍫", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 8, name: "قبعة حفلة", price: 24, emoji: "🥳", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 9, name: "نجمة لامعة", price: 27, emoji: "🌟", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 10, name: "نظارة شمسية", price: 30, emoji: "😎", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 11, name: "آيس كريم", price: 33, emoji: "🍨", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 12, name: "ميكروفون ذهبي", price: 36, emoji: "🎤", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 13, name: "كعكة عيد ميلاد", price: 39, emoji: "🎂", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 14, name: "باقة زهور", price: 42, emoji: "💐", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 15, name: "خاتم فضي", price: 45, emoji: "💍", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 16, name: "سماعة رأس", price: 48, emoji: "🎧", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 17, name: "صندوق مفاجآت", price: 51, emoji: "🎁", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 18, name: "كاميرا فورية", price: 54, emoji: "📷", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 19, name: "باقة لافندر", price: 57, emoji: "🪻", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 20, name: "عطر فاخر", price: 60, emoji: "🧴", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 21, name: "درع الشجاعة", price: 63, emoji: "🛡️", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 22, name: "ساعة فاخرة", price: 66, emoji: "⌚", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 23, name: "كرة ديسكو", price: 69, emoji: "🪩", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 24, name: "ساعة رملية", price: 72, emoji: "⏳", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 25, name: "صولجان ملكي", price: 75, emoji: "🪄", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 26, name: "قلادة ذهبية", price: 78, emoji: "📿", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 27, name: "سيارة رياضية", price: 81, emoji: "🏎️", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 28, name: "تاج ذهبي مرصع بالألماس", price: 84, emoji: "👑", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 29, name: "صاروخ فضائي", price: 87, emoji: "🚀", coinIcon: `${baseAssetUrl}/hamster-coin.png` },
      { id: 30, name: "عرش النجوم", price: 90, emoji: "🌌", coinIcon: `${baseAssetUrl}/hamster-coin.png` }
    ];

    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    return new Response(
      JSON.stringify(
        {
          listImage: `${baseAssetUrl}/gifts-list.jpg`,
          coinIcon: `${baseAssetUrl}/hamster-coin.png`,
          total: gifts.length,
          gifts
        },
        null,
        2
      ),
      {
        headers: {
          ...corsHeaders,
          "content-type": "application/json; charset=utf-8"
        }
      }
    );
  }
};
