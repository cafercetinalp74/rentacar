const liste = document.getElementById("liste");
const filtre = document.getElementById("filtre");
const arac = document.getElementById("arac");
const sonuc = document.getElementById("sonuc");
const alis = document.getElementById("alis");
const teslim = document.getElementById("teslim");

function listele() {
  liste.innerHTML = "";
  araclar
    .filter(a => filtre.value === "hepsi" || a.tip === filtre.value)
    .forEach(a => {
      liste.innerHTML += `
        <a class="kart" href="detay.html?arac=${araclar.indexOf(a)}" style="color:inherit; text-decoration:none">
          <img src="images/${a.resim}" alt="${a.ad}">
          <div>
            <h3>${a.ad}</h3>
            <p>${a.tip}, ${a.vites}</p>
            <p><strong>${a.fiyat} TL / gün</strong></p>
          </div>
        </a>`;
    });
}

araclar.forEach((a, i) => arac.add(new Option(`${a.ad} (${a.fiyat} TL)`, i)));
filtre.addEventListener("change", listele);

const simdi = new Date();
const bugun = new Date(simdi - simdi.getTimezoneOffset() * 60000).toISOString().split("T")[0];
alis.min = teslim.min = bugun;

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const gun = (new Date(teslim.value) - new Date(alis.value)) / 86400000;
  if (gun < 1) {
    sonuc.textContent = "Teslim tarihi alış tarihinden sonra olmalı.";
    return;
  }
  const secilen = araclar[arac.value];
  sonuc.textContent = `${secilen.ad}, ${gun} gün: ${gun * secilen.fiyat} TL. Rezervasyon kaydedildi.`;
  localStorage.setItem("sonRezervasyon", sonuc.textContent);
});

sonuc.textContent = localStorage.getItem("sonRezervasyon") || "";
listele();