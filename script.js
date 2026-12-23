const menus = {
  breakfast: ["نیمرو با نان سنگک", "املت گوجه‌فرنگی", "عدسی داغ", "پنیر و گردو و سبزی", "فرنی با دارچین", "کره و عسل", "حلیم خوشمزه", "کوکو سبزی", "تخم‌مرغ آب‌پز و نان", "نان و پنیر و خرما"],
  lunch: ["قورمه‌سبزی با برنج", "زرشک‌پلو با مرغ", "عدس‌پلو با کشمش", "ماکارونی خانگی", "لوبیاپلو", "ته‌چین مرغ", "کباب تابه‌ای", "دمی گوجه", "خورش قیمه", "استانبولی‌پلو"],
  dinner: ["سوپ جو", "کوکو سیب‌زمینی", "سالاد الویه", "کشک بادمجان", "میرزاقاسمی", "آش رشته", "املت قارچ", "ساندویچ مرغ", "ماست‌وخیار و نان", "سالاد فصل و نان"]
};
const pick = (items, avoid) => {
  const choices = items.filter(item => item !== avoid);
  return choices[Math.floor(Math.random() * choices.length)];
};
const button = document.getElementById("generateBtn");
button.addEventListener("click", () => {
  for (const meal of Object.keys(menus)) {
    const element = document.getElementById(meal);
    element.textContent = pick(menus[meal], element.dataset.previous);
    element.dataset.previous = element.textContent;
  }
  button.innerHTML = "<span>🔄</span> یه منوی تازه بچین <span class=\"arrow\">←</span>";
});
const date = new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long" });
document.getElementById("today").textContent = date.format(new Date());