function buyBook(bookName) {
  const phone = "6285775201146";
  const message = `Saya ingin beli ${bookName}`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

function handleSearch() {
  const input = document.getElementById("searchInput").value;
  alert("Kamu mencari: " + input);
}