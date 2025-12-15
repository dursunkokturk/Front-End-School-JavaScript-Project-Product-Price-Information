/* 
Aşağıdaki gereksinimleri karşılayın:

Ürün bilgileri:

  Ürün adı (string)
  Birim fiyat (number)
  Adet (number)
  İndirim oranı (number – yüzde)


Aşağıdaki hesaplamaları yapın:

  Toplam fiyat
  İndirim tutarı
  İndirimli toplam fiyat

Notlar:

  Matematiksel operatörleri kullanın
  template literal zorunlu
  Gereksiz değişken tanımlamayın
*/

let productName = "Laptop";
let productPrice = "50000";
let productCount = 5;
let discount = 3;

totalPrice = productPrice * productCount;
console.log(`Toplam Fiyat = ${totalPrice}`);

discountPrice = (totalPrice / 100) * 3;
console.log(`İndirim Tutarı : ${discountPrice}`);

discountTotalPrice = totalPrice - discountPrice;
console.log(`İndirimli Toplam Fiyat = ${discountTotalPrice}`);