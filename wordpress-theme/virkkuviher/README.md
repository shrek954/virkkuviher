# Virkkuviher WordPress -teema

Tämä on WordPressiin asennettava, zipattava teema. Ostoskori, kassa, tilaukset ja maksut käsittelee WooCommerce-lisäosa; teema ei itse käsittele korttitietoja eikä takaa maksujen vastaanottoa ilman maksunvälittäjää.

## Pakkaa asennuszip

1. Lataa GitHub-repositorion ZIP (Code → Download ZIP) ja pura se.
2. Avaa puretun kansion `wordpress-theme`.
3. Pakkaa **vain `virkkuviher`-kansio** zip-tiedostoksi. ZIPin juureen pitää tulla `virkkuviher/style.css` ja `virkkuviher/functions.php` (ei ylimääräistä repo-kansiota ympärille).
4. WordPress: Ulkoasu → Teemat → Lisää uusi → Lataa teema → valitse zip → Asenna ja aktivoi.

## Käyttöönotto

1. Asenna ja aktivoi ensin ilmainen WooCommerce-lisäosa.
2. Aktivoi Virkkuviher-teema.
3. Avaa Ulkoasu → Virkkuviher-asennus ja valitse **Luo sivut ja esimerkkituotteet**. Toiminto luo puuttuvat sivut (Kauppa, Meistä, Yhteystiedot, Ostoskori, Kassa ja Oma tili) sekä kahdeksan esimerkkituotetta. Kolmessa ruukunsuojassa on koko- ja värivaihtoehdot. Samannimisiä olemassa olevia sisältöjä ei korvata.
4. Lisää ylläpidossa tuotteille oikeat tuotekuvat, kuvaukset, varastosaldot ja tarvittaessa muokkaa esimerkkihintoja. Lisää myös oma kaupan sähköposti sekä oikeat yhteys- ja yritystiedot.
5. Määritä WooCommerce → Asetukset: kaupan osoite, Suomi, euro, verot, toimitus ja maksut. Toimitusmaksua ei ole pakotettu koodiin; lisää esimerkiksi kiinteä 4,90 € toimitus toimitusvyöhykkeeseen, jos se vastaa toteutunutta toimituskulua.
6. Ota käyttöön maksunvälittäjä WooCommerce → Asetukset → Maksut. Kortti- ja verkkopankkimaksut vaativat valitun palveluntarjoajan, sopimuksen/tunnukset ja testauksen. Testaa tilaus ennen kaupan julkaisua.
7. Aseta Etusivu: Asetukset → Lukeminen → Staattinen etusivu. Tee navigaatiovalikko Ulkoasu → Valikot tai Ulkoasu → Muokkain.

Google Fonts -palvelusta ladataan Lora (otsikot) ja Inter (teksti sekä painikkeet). Etusivun hero- ja bannerikuvat viittaavat tämän GitHub-repositorion julkisiin kuviin. Tuotteiden kuvat lisätään WordPressin mediakirjastosta.

## Rajaukset ja huomioitavaa

- Teema tarvitsee WooCommerce-lisäosan; ostoskori ja kassa eivät ole itsenäinen maksujärjestelmä.
- Sisältö ja hinnat ovat esimerkkejä. Tarkista verot, toimitusehdot, tietosuoja, palautusehdot, yritystiedot ja kuluttajaviestintä ennen myyntiä.
- Yhteystietosivu on sisältöpohja, ei lomakkeen lähetyspalvelu. Lisää tarvittaessa erillinen lomakelisäosa.
- Ulkoiset fontit ja kuvat tarvitsevat verkkoyhteyden. Tuotekuvat ovat kauppiaan lisättävissä.
