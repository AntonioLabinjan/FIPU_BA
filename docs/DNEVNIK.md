# AI dnevnik

## T1 — Postavljanje projekta (datum)
- Cilj termina: Setupirati agenta i napraviti bazični vue frontend projekt
- Najkorisniji prompt (kopiran u cijelosti): Kreiraj direktorij frontend. Direktorij frontend sadržavat će Vue3 projekt sa script setup načinom pisanja. Od dodatnih paketa, dodaj piniu i vite.
- Što je AI napravio dobro: Složio je traženi basic frontend, bez dodavanja eksternih paketa, nepotrebnih stilizacija, animacija i sl.
- Što je AI napravio drugačije nego što sam očekivao: Ništa. Prompt je bio dovoljno jednostavan da nije imao priliku ništa ishalucinirati. Jedino je napisao kod na hrvatskom.
- Što sam dodao u AGENTS.md: Kodiraj sadržaj frontenda da bude na engleskom
- Provjera: Otvorio frontend i vizualno ga pregledao.
- Commit: c679d9e

## T2 - Kreiranje POC Metamask konfiguracije
- Cilj termina: Setupirati metamask i omogućiti osnovno slanje transakcija kroz postojeći Vue Frontend
- Najkorisniji prompt (kopiran u cijelosti): Na postojećem frontendu nadodaj spajanje sa mojim metamask walletom i opciju slanja na drugi wallet
- Što je AI napravio dobro: kreirao je funkcionalno e2e slanje ethereuma s konekcijom na wallet
- Što je AI napravio drukčije nego što sam očekivao: Kreirao je ethereum "backend" dio unutar frontend fajlova. It works, ali očekivao sam da će to biti odvojeni file, no uopće mi ne smeta takav pristup, dapače.
- Što sam dodao u AGENTS.md: Drži backend skripte za rad s eth u frontend kodu kako ne bismo nepotrebno nagomilavali fajlove
- Provjera: Manualni code review i testno slanje kolegi
- Commit: 69dd05e

## T3 - Tablica
- Datum: 2026-11-02
- Cilj termina: Recenzirati specifikaciju BoxChain, zabilježiti odluke o nalazima te povezati funkcije s kriterijima prihvaćanja.
- Najkorisniji prompt (kopiran u cijelosti): U SPEC-u popuni Sljedivost: tablicu Funkcija | Kriteriji. Svaki kriterij mora se pojaviti barem jednom. Funkcija bez kriterija dobiva kriterij; kriterij bez funkcije znači da funkcija nedostaje.
- Što je AI napravio dobro: Dodao je kriterije K11–K13 za pregled salda i statusa karijere, zabranu samostalnih prijenosa tokena te metapodatke BoxTokena. Popunio je Sljedivost tablicom koja povezuje funkcije s kriterijima K1–K13.
- Provjera: Ručno pregledana izmjena u SPEC.md; provjereno je da je svaki kriterij od K1 do K13 naveden barem jednom u tablici Sljedivost.
- Commit: d5ca0256c86e8b732d59383ee2761c87149821d5

| Nalaz | Prijedlog rješenja | Odluka (prihvaćeno / odbijeno) | Obrazloženje |
|---|---|---|---|
| Nije definiran jedinstveni identifikator meča ni zaštita od ponovnog poravnanja. | Svaki meč ima jedinstveni ID; poravnati meč ne može se ponovno obraditi. | Prihvaćam |Unique ID mi je najjednostavnije rješenje ovog problema |
| Dva boksača mogu potvrditi izmišljeni meč ili koristiti više novčanika. | Definirati izvor istine i provjerljiv način dokazivanja meča odnosno identiteta boksača. |Prihvaćam |Moraju potencijalno priložiti neki legit ID (tipa licencu)|
| Jednostrana prijava može ostati neriješena bez roka, povlačenja ili izmjene. | Definirati može li se prijava na čekanju povući ili izmijeniti te pravila za druge mečeve. |Prihvaćam |Definiramo rok za potvrdu od drugog boksača, pa ako istekne, prijava se poništava |
| Nije zabranjen meč boksača protiv samoga sebe. | Prijava s istom adresom sudionika pada bez promjene stanja. |Prihvaćam|Jako jednostavno rješenje koje će onemogućiti takve situacije |
| Nije izričito testiran poraz s točno 5 BOX. | Nakon takvog poraza saldo gubitnika je 0, karijera završena, a pobjednik dobiva ukupno 6 BOX. |Prihvaćam|Prijedlog je logičan i ima smisla |
| Nije testirano odbijanje meča kada je završena karijera protivnika. | Ako je karijera bilo kojeg sudionika završena, prijava pada s definiranom greškom. |Odbijeno|Kada protivnikova karijera završi, više neće biti opcija za dogovaranje mečeva |
| Pravila oporavka ne određuju valjanost novog novčanika ni status starog. | Odbiti oporavak na nultu, istu ili registriranu adresu; stari novčanik nakon oporavka ne može se ponovno registrirati. |Prihvaćeno |Novčanik mora biti unique za svakog boksača |
| Nije definirano što oporavak radi s neriješenim prijavama meča. | Oporavak s neriješenom prijavom pada bez promjene stanja. |Prihvaćeno |Nakon isteka roka, prijava će se smatrat poništenom i oporavak će biti dopušten |
| Nisu definirane provjere koje zabranjuju samostalni prijenos tokena. | Izravni `transfer` i `transferFrom` izvan poravnanja meča padaju; testirati i točne količine tokena s 18 decimala. |Prihvaćeno |Prijenos se veže uz potvrđeni meč i tokeni se ne mogu prenijeti van tog slučaja |
| Kriteriji ne provjeravaju ukupnu količinu tokena ni ponovljeno poravnanje. | Registracija stvara 50 BOX, pobjeda točno 1 BOX, prijenos ne mijenja ukupnu količinu, a remi je ne mijenja. |Prihvaćeno |Tehnički gledano, ima smisla te je u skladu s logičkim pravilima|

## T4 - Provjera kriterija BoxChainTokena
- Datum: 2026-11-02
- Cilj termina: Usporediti tri očekivana ponašanja tokena sa stvarnim rezultatima.
- Najkorisniji prompt (kopiran u cijelosti): Odaberi tri kriterija o tokenu iz svog SPEC-a: jedan uspješan, jedan neuspješan koji se tiče ovlasti i jedan po izboru (npr. prenosivost ili granica iznosa). Svaki klikni u Remixu; račune mijenjaj u izborniku Account, a tekst upiši u navodnicima.
- Provjera: Pokrenuti lokalne Hardhat testove jer Remix se nije učitao. Rezultat: 8 testova prošlo.
- Nalaz i odluka: Nema odstupanja u tri provjerena ponašanja; za ove provjere nisu potrebne izmjene koda ni SPEC-a. Ovo je lokalna automatizirana provjera, ne ručno klikanje u Remixu.

| Provjera | Očekivano prema SPEC-u | Dobiveno | Nalaz (kriv kod ili SPEC?) | Korekcija |
|---|---|---|---|---|
| K13 — čitanje metapodataka | `name()` vraća `"BoxToken"`, `symbol()` vraća `"BOX"`, a `decimals()` vraća `18`. | Dobivene su vrijednosti `"BoxToken"`, `"BOX"` i `18`. | Nema odstupanja. | Nije potrebna. |
| Ovlasti — poziv `mint` s računa koji nije modul | Samo modul smije izdavati tokene; poziv drugog računa mora pasti. | Poziv je pao s `UnauthorizedModule`; saldo i ukupna količina nisu promijenjeni. | Nema odstupanja. | Nije potrebna. |
| K12 — samostalni `transfer` | Prijenos izvan potvrđenog meča mora pasti, a salda ostati nepromijenjena. | Poziv je pao s `StandaloneTransfersDisabled`; salda su ostala nepromijenjena. | Nema odstupanja. | Nije potrebna. |

## T5 - Povezivanje BoxChain frontenda i priprema deploya
- Datum: 2026-11-04
- Cilj termina: Povezati frontend s BoxChain ugovorima, omogućiti korištenje aplikacije na Sepoliji i pripremiti deploy modula iz MetaMaska.
- Najkorisniji promptovi:
  - „Now, your task is to modify the frontend so it is connected to existing contracts in contracts subfolder and make e2e functional app“
  - „We need to deploy our module“
- Što je AI napravio dobro: Dodao je nedostajuću implementaciju `BoxChainModul`, koja pri deployu kreira `BoxChainToken`, te testove za registraciju, prijavu/poravnanje mečeva, remi, završetak karijere i oporavak novčanika. Frontend je povezan s ugovorima preko ethers v6 i omogućuje pregled BOX salda/statusa karijere, registraciju, prijavu i provjeru mečeva te oporavak novčanika. Dodan je i deploy tok koji koristi potpis u MetaMasku, sprema adresu modula u browser te je prikazuje nakon potvrde transakcije.
- Što je AI napravio drugačije nego što sam očekivao: U repozitoriju nije postojala implementacija `BoxChainModul`, samo sučelje, pa ju je dodao zajedno s testovima. Nije izvršio stvarni Sepolia deploy jer integrirani browser nije imao MetaMask; transakcija nije poslana i adresa ugovora još nije dobivena.
- Provjera: `npm test` — 18 testova prošlo; `npm --prefix frontend run build` — uspješan; lokalna browser provjera prikaza aplikacije — uspješna. Stvarni deploy i e2e provjera na Sepoliji još nisu provedeni.
- Napomena: Trenutačna implementacija odbija oporavak novčanika dok postoje neriješene prijave meča. Automatsko poništavanje prijave nakon roka još nije implementirano.
- Predložena commit poruka: `feat: add BoxChain Sepolia deployment and frontend integration`
- Commit: 6bfcb67a2f11326ffb564fac9dd538ac046035b7.

## Vježba 4: testovi
- Prompt: „Prema kriterijima prihvaćanja K1–K13 u `docs/SPEC.md` napiši Hardhat 3 testove u JavaScript ESM-u, po jedan neovisan `it()` test po kriteriju, koristeći Mocha, Chai i ethers v6. Provjeri točne poruke grešaka i događaje; nemoj mijenjati ugovor.”
- Testova: 13, prolazi: 13 (`npx hardhat test test/BoxChainToken.test.js`).
- Greška AI-ja koju sam uočio: U testu K4 prvo je izostavljena prva prijava meča, pa test nije mogao očekivati potvrđeni meč. Ispravljeno je dodavanjem prijave prije potvrde.
- Mutacijska provjera: privremeno sam zakomentirao `require(!isRegistered[msg.sender], "Boxer already registered.")` u `BoxChainModul.sol`; pao je test „K2: rejects registering the same boxer twice”. Vratio sam `require` i svih 13 testova ponovno je prošlo.

## Vježba 4: objava na lokalnoj mreži
- Adresa ugovora / hash transakcije / blok / gas: `0x5fbdb2315678afecb367f032d93f642f64180aa3` / `0x6334eb448c9a7d054fd21b62d6f70fd5848866b220b2096edd5c47dceb1b4a0b` / `1` (`0x20ce45e7caa4fd9aca810cd3c90b8f6798cd7c9c9d0a30e11817c8ac9acfc15a`) / `3,071,535`.
- Zašto objava troši gas, a čitanje salda ne? Objavljivanje izvršava konstruktor i sprema bytecode ugovora u stanje blockchaina, što zahtijeva izračun i zapis te troši gas. Čitanje salda (`balanceOf`) je `view` poziv: ne mijenja stanje i lokalnim `eth_call` pozivom ne šalje transakciju ni ne troši gas.
- Zašto je poziv `registerBoxer()` potrošio puno manje gasa od objave? To je obična transakcija nad već objavljenim `BoxChainModul` ugovorom: registrira boksača i dodjeljuje 50 BOX. Za razliku od deploya, ona ne sprema bytecode ugovora u blockchain, već plaća za izvršene operacije i promjene stanja. Zapis deploya iznad ne sadrži registracijsku transakciju, pa njezin gas treba zabilježiti iz zasebnog poziva.
- Poziv registracije na pokrenutom lokalnom nodeu (zamijeni adresu modula onom iz deploy izlaza): `MODULE_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3 npx hardhat run scripts/register.js --network localhost`. Skripta koristi prvi otključani račun nodea i ispisuje hash transakcije i stvarno potrošeni gas. Pokreni je samo jednom za taj račun jer ponovna registracija pada.
- Što bi se dogodilo s ugovorom da sad ugasim `npx hardhat node`? Zadani lokalni node drži blockchain stanje u memoriji, pa se gašenjem nodea gubi i deployani ugovor. Ponovnim pokretanjem dobiva se nova lokalna mreža; ugovor treba ponovno objaviti.

Contract deployment iz terminala:

 Contract deployment: BoxChainModul
  Contract address:    0x5fbdb2315678afecb367f032d93f642f64180aa3
  Transaction:         0x6334eb448c9a7d054fd21b62d6f70fd5848866b220b2096edd5c47dceb1b4a0b
  From:                0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266
  Value:               0 ETH
  Gas used:            3071535 of 3071535
  Block #1:            0x20ce45e7caa4fd9aca810cd3c90b8f6798cd7c9c9d0a30e11817c8ac9acfc15a

eth_getTransactionByHash
eth_getTransactionReceipt
eth_call
  Contract call:       BoxChainModul#boxToken
  From:                0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266
  To:                  0x5fbdb2315678afecb367f032d93f642f64180aa3

## Lokalno E2E testiranje frontend-a i Hardhata
- Datum: 2026-11-16
- Cilj: Povezati postojeći Vue frontend s lokalnim Hardhat nodeom kako bi se deploy, registracija i mečevi mogli testirati bez Sepolia ETH-a.
- Što je napravljeno: Frontend podržava Sepoliju i Local Hardhat (chain ID `31337`), može dodati/prebaciti MetaMask mrežu, deployati modul iz UI-ja i spremiti adresu odvojeno za svaku mrežu. Dodana je `scripts/fund-local-account.js` skripta za slanje 10 lokalnih testnih ETH-a javnoj adresi te su u README-u opisani koraci za lokalni e2e test.
- Provjera: `npm --prefix frontend run build` uspješan; `npm test` — 31 test prošao; funding skripta uspješno izvršena na privremenoj lokalnoj Hardhat mreži; frontend se učitao u browseru. Lokalni Hardhat RPC odgovarao je na chain ID `31337`.
- Ograničenje: Stvarni deploy iz Brave Walleta na Local Hardhat nije potvrđen. Wallet je odbio transakciju s `Nonce too high` (očekivan nonce 0, poslan 13); deploy transakcija je također prijavila `StackUnderflow`. Potrebno je riješiti nesklad noncea pa ponoviti ručni e2e deploy prije nego što se može potvrditi da cijeli UI→wallet→Hardhat tok radi.

- Usporedba s Dijelom 1: ni ja ni AI pregledavač nismo pronašli ranjivosti ili odstupanja od specifikacije, pa nema razlika u nalazima.

## Dio 3 — Napadački testovi
- Nalaz: nema prihvaćenih ranjivosti za popravak; postojeći ugovor već ograničava izdavanje tokena na modul i odbija samostalne prijenose.
- Testovi: `test/Sigurnost.test.js` dodaje S1 (ne-modul ne može izdavati tokene) i S2 (samostalni `transfer` i neovlašteni `transferFrom` padaju, a salda ostaju ista).
- Redoslijed crveno-zeleno: testovi su prošli na neizmijenjenom ugovoru (`2 passing`), zato nije bilo pošteno prikazati nepostojeći pad ili napraviti lažni popravak/commit.
- Provjera: `npx hardhat test test/Sigurnost.test.js` — 2 testa prošla; `npm test` — 33 testa prošla.
- Commiti: `96e0f83` dodaje napadačke testove; završni commit bilježi da popravak ugovora nije potreban jer zaštita već prolazi test.

## Vježba 5 — Čitanje storage slotova
- Prepoznati slotovi: slot 3 sadrži naziv tokena `BoxToken`, a slot 4 simbol `BOX`; slot 2 sadrži ukupnu količinu tokena i u ovom ispisu iznosi nula.
- Privatnost: Lozinku, kod za popust ni osobni podatak ne spremamo u ugovor jer je sadržaj blockchaina javno čitljiv, čak i kada je varijabla označena kao `private`.

## Sekundarna sigurnosna provjera i popravak
- Sekundarna, neovisna provjera pronašla je da prva prijava može blokirati oporavak novčanika i zauzeti globalni ID bez vremenskog ograničenja. Također je potvrdila da dva novčanika mogu dogovoriti izmišljeni meč; to je preostali rizik obostrane potvrde, koji smo odlučili prihvatiti.
- Tijekom pripreme testova dodatno je pronađeno da se oporavljeni stari novčanik mogao ponovno registrirati, suprotno ranijoj prihvaćenoj odluci iz T3.
- Prije popravka: testovi za rok su dali `2 passing, 2 failing` (kasna potvrda je još prolazila, a `expireMatch` nije postojao). S5 je pao jer je ponovna registracija starog novčanika uspjela; S3 je potvrdio da je nepozvana prijava blokirala oporavak protivnika.
- Popravak prijava: dodan je rok od 7 dana i javni `expireMatch`. Samo prvi prijavitelj ima meč na čekanju za potrebe oporavka; nepozvana prijava ne blokira protivnika. Nakon isteka bilo koji račun može poništiti meč, očistiti brojač prvog prijavitelja i osloboditi ID. Zakašnjela potvrda se odbija, a poništavanje ne mijenja salda ni ukupnu količinu. Frontend nudi poziv za poništavanje.
- Popravak novčanika: ugovor bilježi adrese koje su ikada bile povezane s karijerom te odbija ponovnu registraciju starog novčanika i oporavak na ranije korištenu adresu.
- Preostala ograničenja: globalni ID nepotvrđenog meča može se zauzeti do 7 dana; dva novčanika i dalje mogu dogovoriti izmišljeni meč jer je obostrana prijava odabrani izvor istine, a ugovor ne provjerava stvarne identitete ni događaje.
- Provjera nakon popravka: `npx hardhat test test/Sigurnost.test.js` — 5 testova prošlo; `npm test` — 36 testova prošlo; `npm --prefix frontend run build` — uspješan.
- Napomena za deploy: popravak je u novom bytecodeu; već deployani moduli nisu nadogradivi i moraju se ponovno deployati da bi ga dobili.

## Sepolia deploy BoxChainModul
- Datum: 2026-11-30
- Mreža: Sepolia (chain ID `11155111`)
- Status: uspješno objavljeno; Etherscan prikazuje dva stvorena ugovora.
- Adresa modula: `0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369`
- Adresa tokena: `0x66a815018b7d33c50e1c24fe2be47d8b4043c70e`
- Transakcija: [`0x93a1095bc894020bcb82a6cba1c12fc3aeb0eb2ba94d048f6ef26dd229968a49`](https://sepolia.etherscan.io/tx/0x93a1095bc894020bcb82a6cba1c12fc3aeb0eb2ba94d048f6ef26dd229968a49)
- Napomena: Deploy transakcija je uspjela, ali skripta je nakon toga pala pri čitanju `boxToken()`. Nemoj ponovno deployati samo zbog te greške.

### Podaci transakcije na Etherscanu

| Polje na Etherscanu | Što znači | Tvoja vrijednost |
|---|---|---|
| Status | Uspjela ili pala | Success |
| Block | U kojem je bloku i koliko potvrda ima | [12242499](https://sepolia.etherscan.io/block/12242499) |
| From | Tvoj razvojni račun | `0xC1C8F892cb797cC47a95951101A6D0D94d1e89c4` |
| To | Piše `Contract Creation` i adresu novog ugovora: objava nema primatelja | `Contract Creation` — modul `0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369`; token stvoren konstruktorom `0x66a815018b7d33c50e1c24fe2be47d8b4043c70e` |
| Value | `0 ETH`: objava ne šalje novac | 0 ETH |
| Gas Used | Koliko je posla mreža napravila | 24,260,102 |
| Gas Price | Cijena jedne jedinice gasa u tom trenutku (`Gwei`) | 0.0000001 Gwei (100 wei; odgovara naknadi i potrošenom gasu) |
| Transaction Fee | `Gas Used × Gas Price`, ono što si platio | 0.0000000024260102 ETH |

### Zašto su zabilježene dvije transakcije?

To su dvije različite faze rada projekta. Prva transakcija je **deploy**: stvara `BoxChainModul`, a njegov konstruktor pritom stvara i `BoxChainToken`. Zato Etherscan prikazuje dva stvorena ugovora. Nije poslan ETH (`Value: 0 ETH`), ali je potrošen gas za izvršavanje konstruktora i spremanje ugovora na Sepoliji.

Druga transakcija je **registracija boksača**: ona ne stvara novi ugovor, nego poziva već objavljeni `BoxChainModul`. Modul registrira račun i kroz `BoxChainToken` dodjeljuje mu početnih 50 BOX. I ta promjena stanja troši gas; kasnije samo čitanje salda ne šalje transakciju i ne troši gas.

### Registracija boksača i dodjela 50 BOX

- Transakcija: [`0xea8ce07d8a0afa2b377d177649f24eea8ccf6371ae51eb261ebfc04028868fd2`](https://sepolia.etherscan.io/tx/0xea8ce07d8a0afa2b377d177649f24eea8ccf6371ae51eb261ebfc04028868fd2)

| Polje na Etherscanu | Što znači | Tvoja vrijednost |
|---|---|---|
| Status | Uspjela ili pala | Success |
| Block | U kojem je bloku i koliko potvrda ima | [12242536](https://sepolia.etherscan.io/block/12242536) |
| From | Račun koji je poslao transakciju | `0xC1C8F892cb797cC47a95951101A6D0D94d1e89c4` |
| To | Ugovor s kojim je transakcija komunicirala | `0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369` |
| Value | ETH poslan uz transakciju | 0 ETH |
| Gas Used | Koliko je posla mreža napravila | 574763 |
| Gas Price | Cijena jedne jedinice gasa u tom trenutku | 0.010000008 Gwei |
| Transaction Fee | `Gas Used × Gas Price`, ono što si platio | 0.000005747634598104 ETH |

### Događaji u potvrdi registracije

Potvrda transakcije sadrži dva relevantna događaja ([Etherscan logovi](https://sepolia.etherscan.io/tx/0xea8ce07d8a0afa2b377d177649f24eea8ccf6371ae51eb261ebfc04028868fd2#eventlog)):

- `Transfer` iz ugovora `BoxChainToken` (`0x66a815018b7d33c50e1c24fe2be47d8b4043c70e`): od nulte adrese do registriranog boksača, vrijednost `50000000000000000000` odnosno 50 BOX (log indeks 44).
- `BoxerRegistered` iz ugovora `BoxChainModul` (`0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369`): registrirani boksač `0xC1C8F892cb797cC47a95951101A6D0D94d1e89c4` (log indeks 45).

### Usporedba lokalne i Sepolia objave

| Mreža | Modul | Blok | Potrošeni gas | Naknada |
|---|---|---:|---:|---|
| Lokalni Hardhat | `0x5fbdb2315678afecb367f032d93f642f64180aa3` | 1 | 3,071,535 | Nema stvarne ETH naknade |
| Sepolia | `0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369` | 12242499 | 24,260,102 | 0.0000000024260102 ETH |

Lokalni deploy koristio je oko 7.9 puta manje gasa od zabilježenog Sepolia deploya. Ovo su deployi s različitih mreža i datuma, ne kontrolirana usporedba identičnih buildova; lokalni Hardhat ne naplaćuje stvarnu mrežnu naknadu. Sepolia deploy transakcija i detalji bloka dostupni su na [Etherscanu](https://sepolia.etherscan.io/tx/0x93a1095bc894020bcb82a6cba1c12fc3aeb0eb2ba94d048f6ef26dd229968a49).

## Verifikacija ugovora preko Sourcifyja

- **Zašto:** Korisnici mogu usporediti objavljeni izvorni kod s bytecodeom na Sepoliji, umjesto da se oslanjaju samo na opis ugovora.
- **Čime:** Hardhat naredbom `verify` s Sourcify backendom; za ovaj postupak Sourcify ne traži API ključ.
- **Što se verificira:** `BoxChainModul` na `0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369` i `BoxChainToken` na `0x66a815018b7d33c50e1c24fe2be47d8b4043c70e`.
- **Kako:** Modul nema konstruktora s argumentima. Tokenov konstruktor prima modula, zato se njegova adresa navodi nakon tokenove adrese.
  ```bash
  npx hardhat verify sourcify --network sepolia 0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369
  npx hardhat verify sourcify --network sepolia 0x66a815018b7d33c50e1c24fe2be47d8b4043c70e 0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369
  ```
- **Rezultat:** `BoxChainToken` je uspješno verificiran na Sourcifyju. Prvi pokušaj s minimalnim compiler inputom nije prošao; ponovni pokušaj s punim Solidity compiler inputom uspio je. Sourcify napominje da se kao rezultat mogu prikazati i nepovezani ugovori. Provjera `BoxChainModul` naredbom je potvrdila da je ugovor već verificiran na Sourcifyju.
- **Verificirani ugovori:** [`BoxChainToken`](https://sourcify.dev/server/repo-ui/11155111/0x66a815018b7d33c50e1c24fe2be47d8b4043c70e) i [`BoxChainModul`](https://sourcify.dev/server/repo-ui/11155111/0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369).
- **Preostalo:** Nema; oba ugovora su verificirana.

## E6 — konfiguracija, objava i provjere

- **Konfiguracija mreže:** U `hardhat.config.js` dodana je Sepolia mreža (`chainId 11155111`) s `SEPOLIA_RPC_URL` i `SEPOLIA_PRIVATE_KEY` dohvaćenima kroz Hardhat keystore. Tajne nisu upisane u konfiguraciju.
- **Deploy skripta:** `scripts/deploy.js` ispisuje mrežu, račun, saldo, hash deploy transakcije, adrese modula i tokena te Etherscan poveznice na Sepoliji. Modul stvara token u konstruktoru.
- **RPC poteškoća:** Početni RPC URL vraćao je HTTP 404. Ispravljena je adresa na `https://ethereum-sepolia-rpc.publicnode.com`.
- **Ishod deploya:** Transakcija `0x93a1095bc894020bcb82a6cba1c12fc3aeb0eb2ba94d048f6ef26dd229968a49` uspješno je objavila oba ugovora. Nakon toga je skripta pala pri čitanju `boxToken()` i nije ispisala adrese; Etherscan je potvrdio uspješan deploy, pa se ugovori nisu ponovno objavljivali.
- **Registracija:** `scripts/register.js` povezuje se s već objavljenim modulom, registrira račun iz `SEPOLIA_PRIVATE_KEY` i nakon transakcije ispisuje BOX saldo. Račun `0xC1C8F892cb797cC47a95951101A6D0D94d1e89c4` registriran je transakcijom `0xea8ce07d8a0afa2b377d177649f24eea8ccf6371ae51eb261ebfc04028868fd2` i dobio je početnih 50 BOX. Ponovna registracija nije moguća.
- **Etherscan verifikacija:** `ETHERSCAN_API_KEY` spremljen je u Hardhat keystoreu, a konfiguracija `verify.etherscan.apiKey` koristi `configVariable`. Korisnik je potvrdio uspjeh verifikacije obaju ugovora ovim naredbama:
  ```bash
  npx hardhat verify etherscan --network sepolia 0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369
  npx hardhat verify etherscan --network sepolia 0x66a815018b7d33c50e1c24fe2be47d8b4043c70e 0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369
  ```
  Druga naredba prosljeđuje adresu modula kao tokenov konstruktorski argument. API ključ nije zapisan u repozitorij.
- **Blockscout provjera:** Kartica Contract za `BoxChainToken` prikazala je „Contract source code verified (exact match)”, izvor `BoxChainToken.sol` i Solidity `0.8.24`. Poziv `balanceOf(0xC1C8F892cb797cC47a95951101A6D0D94d1e89c4)` vratio je `50000000000000000000`, odnosno 50 BOX s obzirom na 18 decimala. Uputa o 10 tokena ne odgovara ovom projektu: registracija boksača daje 50 BOX.
- **README:** Dodane su Sourcify poveznice na verificirani kod oba ugovora.
- **Provjera nakon izmjena:** `npm test` — 36 testova prošlo; `npx hardhat run scripts/deploy.js` — lokalni deploy uspješan; `node --check scripts/register.js` — uspješan.

## Korak 7 — izvoz podataka za sučelje i provjera

- **Izvoz:** `scripts/izvezi-za-sucelje.js` pročitao je Sepolia lanac i zapisao [`frontend/src/ugovori/BoxChainToken.json`](../frontend/src/ugovori/BoxChainToken.json). Ispis: `BoxChainToken at 0x66A815018B7d33c50E1c24fe2BE47d8B4043C70e, chainId 11155111, deployment block 12242499`. Blok `12242499` odgovara [Etherscanu](https://sepolia.etherscan.io/tx/0x93a1095bc894020bcb82a6cba1c12fc3aeb0eb2ba94d048f6ef26dd229968a49).
- **Keystore:** Prvo je pokrenuta tražena naredba `npx hardhat run scripts/izvezi-za-sucelje.js --network sepolia`, ali Hardhatov prompt lozinke nije dostupan u neinteraktivnom terminalu (`HHE32`). Lozinka nije unesena. Za read-only provjeru korišten je privremeni Hardhat config s javnim Sepolia RPC-om i bez računa; config je nakon provjere uklonjen. Skripta ne potpisuje transakcije ni ne objavljuje ugovore.
- **Pogrešna adresa:** Privremeno je promijenjena zadnja znamenka modula na `...2368`, zatim je vrijednost vraćena. Ispis: `BoxChainModul was not found at 0x9464dBa37fbCDec3dCa4DcdDCee5d130b1Fc2368 on sepolia (chainId 11155111).` Proces je završio s kodom 1.
- **Bez `--network sepolia`:** Naredba `npx hardhat run scripts/izvezi-za-sucelje.js` javila je: `BoxChainModul was not found at 0x9464DBa37FBcdEC3dCa4DcdDcee5D130b1Fc2369 on default (chainId 31337).` Proces je završio s kodom 1.
- **Provjera izlaza:** SHA-256 JSON-a prije negativnih testova i nakon njih bio je isti: `a65c29582857130f555bd2593f8913aa570c0139cbf81b25227c627f93452beb`. Pogrešna adresa i zadana lokalna mreža nisu zapisale niti izmijenile JSON.
- **Napomena:** Hardhat je pri uspješnom pokretanju ispisao upozorenje da je `network.connect()` zastario; taj API je korišten jer je izričito propisan u uputi.
- **Popravak greške s potvrdom:** Pokretanje iz korisnikova terminala došlo je do Sepolije, ali `getTransactionReceipt` vratio je `null` za postojeću objavnu transakciju. Skripta sada prvo dohvaća transakciju, zatim čeka potvrdu do 30 sekundi i koristi potvrdu za validaciju adrese i bloka.
- **Ponovna provjera nakon popravka:** Točni Sepolia podaci ponovno su dali chain ID `11155111` i blok `12242499`; izlaz JSON-a ostao je ispravan. Pogrešna adresa i zadana mreža i dalje završavaju s kodom 1 prije pisanja datoteke. SHA-256 nakon oba negativna testa ostao je `a65c29582857130f555bd2593f8913aa570c0139cbf81b25227c627f93452beb`. Nije objavljen novi ugovor.
- **Korisnikova završna provjera:** Izvorna naredba `npx hardhat run scripts/izvezi-za-sucelje.js --network sepolia` uspješno je završila u interaktivnom terminalu i ispisala token `0x66A815018B7d33c50E1C24fe2BE47d8B4043C70e`, chain ID `11155111` i blok `12242499`. Lozinka keystorea nije zabilježena. Upozorenje o zastarjelosti `network.connect()` ne sprečava uspješno izvođenje.
- **ABI provjera:** `BoxChainToken.json` sadrži `balanceOf(address)` i ERC-20 događaj `Transfer(address indexed from, address indexed to, uint256 value)`, koji bilježi mint početnih BOX-a od nulte adrese. `BoxerRegistered` pripada `BoxChainModul` ABI-ju, ne token ABI-ju.

## Vue sučelje — MetaMask i čitanje BOX salda

- **Provider i ABI:** Dodan je `frontend/src/blockchain.js` s `BrowserProvider` objektom pohranjenim u običnoj varijabli modula i read-only `Contract` objektom koji koristi ABI iz `frontend/src/ugovori/BoxChainToken.json`. Provider se ponovno stvara nakon promjene mreže kako ethersov spremljeni `chainId` ne bi blokirao osvježavanje.
- **Pinia novčanik:** `frontend/src/stores/novcanik.js` čuva samo adresu, `chainId`, saldo, boolean za ulogu i poruku greške. `spoji()` traži račune preko `eth_requestAccounts`; `osvjezi()` prvo provjerava mrežu, a saldo čita samo na Sepoliji. Store sluša `accountsChanged` i `chainChanged`.
- **Sučelje:** `App.vue` prikazuje poruku za nedostajući MetaMask ili pogrešnu mrežu, adresu, BOX saldo i oznaku uloge; nije dodano slanje transakcija kroz novi novčanik.
- **Admin uloga:** U ugovorima nije implementirana admin uloga ni getter za nju. Nije izmišljena niti čitana; sučelje prikazuje `Not implemented`.
- **Provjera:** `npm --prefix frontend run build` uspješan. U browseru su provjereni prikaz bez MetaMaska te simulirani Sepolia račun/saldo i događaji `accountsChanged` i `chainChanged`; nakon promjene mreže prikazuje se očekivani chain ID `11155111`. Simulirani saldo nije stvarno očitanje s lanca.

### Kontrolni popis prije pokretanja

| Provjera | Status | Nalaz |
|---|---|---|
| Koristi se `BrowserProvider` i `Contract` iz ethers v6, ne ethers v5 `Web3Provider`. | Vrijedi | `frontend/src/blockchain.js` uvozi `BrowserProvider` i `Contract` iz `ethers`; `Web3Provider` se ne koristi. |
| Provider i ugovor nisu spremljeni u `ref`, `reactive` ni Pinia store. | Vrijedi | Provider je obična varijabla modula u `blockchain.js`; token ugovor se stvara lokalno pri čitanju, a store vraća samo primitivno stanje i akcije. |
| `chainId` se provjerava prije čitanja stanja ugovora. | Vrijedi | `osvjezi()` dobiva mrežu, uspoređuje `chainId` s vrijednošću iz JSON-a pa tek nakon toga poziva `balanceOf`. |
| Read-only ugovor koristi provider, ne signer. | Vrijedi | `getReadOnlyTokenContract()` daje `Contract` objektu `BrowserProvider`; signer se koristi samo u postojećim akcijama koje šalju transakcije. |
| Adresa i ABI tokena dolaze iz JSON-a iz Dijela 2. | Vrijedi | `blockchain.js` uvozi `BoxChainToken.json` i koristi `adresa` i `abi`; nema ručno prepisane token adrese ni ABI-ja. |

- **Popravci:** Nije bilo stavki koje ne prolaze; kod nije mijenjan u ovom pregledu.

## Raspored odgovornosti u Vue sučelju

- Ethers i MetaMask komunikacija premješteni su iz `App.vue`: `blockchain.js` upravlja providerom, wallet RPC-jem i read-only token ugovorom, dok je `boxchain.js` zadužen za interakcije s modulom i transakcije.
- Pinia store čuva samo prikazno stanje i izlaže akcije za wallet i BoxChain tokove; `App.vue` koristi storeove vrijednosti i akcije, bez ethers importa.
- Očuvani su postojeći deploy, registracija, prijava/provjera/poništenje meča, oporavak novčanika i promjena mreže.
- Provjera nakon preraspodjele: `npm --prefix frontend run build` uspješan. Browser test s mock providerom prikazao je saldo, obradio promjene računa i mreže te nije čitao token saldo nakon prebacivanja na lokalni chain. Testni provider uklonjen je nakon provjere.

## Vježba 7 — scenariji 12–13

| Scenarij | Rezultat |
|---|---|
| Pogrešna mreža | Mock providerom promijenjen je chain ID sa Sepolije na Ethereum Mainnet (`1`), a sučelje je prikazalo `Wrong network. Expected chain ID 11155111; connected to 1.` Korisnik je zatim potvrdio stvarnu promjenu u MetaMasku: povratkom na Sepoliju poruka je nestala i podaci su se vratili bez reloada. |
| Administrator | Nije primjenjivo: `BoxChainModul` i token ne implementiraju admin ulogu ni getter. Sučelje zato prikazuje `Not implemented`; uloga nije izmišljena. Razvojni račun ima 50 BOX prema Blockscout provjeri u nastavku. |
| Drugi račun | Mock providerom događaj `accountsChanged` prebacio je sučelje s računa iz snimke (`0xb2e1…23f3`, 0 BOX) na razvojni račun (`0xc1c8…89c4`, 50 BOX); adresa i saldo ažurirali su se bez reloada. |
| Usporedba `balanceOf` s lancem | Blockscout Sepolia `eth_call` na `BoxChainToken.balanceOf` vratio je `0` za `0xb2e1…23f3` i `50000000000000000000` za `0xc1c8…89c4` (50 BOX, 18 decimala). Vrijednosti se podudaraju s odgovarajućim prikazima sučelja. |

## Povijest dodjela BOX-a

- Token ABI nema poseban događaj za dodjelu; povijest se čita iz ERC-20 događaja `Transfer`, koji sadrži pošiljatelja, primatelja i iznos. Prijenos od nulte adrese prikazuje se kao `Token mint`, a ostali kao `Module transfer`.
- Upit čita događaje od `blokObjave` (`12242499`) do `latest` i sortira ih od najnovijeg. Ugovor prije bloka objave nije postojao, a javni RPC-ovi ograničavaju raspon blokova koji se može pretražiti.
- [Etherscan Events](https://sepolia.etherscan.io/address/0x66A815018B7d33c50E1c24fe2BE47D8B4043C70e#events) prikazuje `Latest 1 Contract Event`. Sučelje prikazuje isti jedan redak: 50 BOX primatelju `0xC1C8F892cb797cC47a95951101A6D0D94d1e89c4`, blok `12242536`, transakcija [`0xea8ce07d8a0afa2b377d177649f24eea8ccf6371ae51eb261ebfc04028868fd2`](https://sepolia.etherscan.io/tx/0xea8ce07d8a0afa2b377d177649f24eea8ccf6371ae51eb261ebfc04028868fd2).
- Provjera prikaza napravljena je mock providerom s podacima tog stvarnog Etherscan događaja; tablica je prikazala jedan redak s iznosom, razlogom, blokom i poveznicom na transakciju.

## Vježba 7: sučelje, novčanik i čitanje

- **Što je AI napisao krivo ili zastarjelo i kako sam to našao:** Pregledom kontrolnog popisa i rasporeda odgovornosti našao sam ethers logiku u `App.vue`. Premjestili smo komunikaciju s MetaMaskom i read-only token ugovor u `blockchain.js`, a stanje u Pinia store. Završna provjera pokazala je ethers v6 `BrowserProvider` (ne v5 `Web3Provider`), provider kao običnu varijablu modula i samo obične podatke u storeu.
- **Pogrešna mreža:** Na Ethereum Mainnetu sučelje je prikazalo `Wrong network. Expected chain ID 11155111; connected to 1.` Povratkom na Sepoliju podaci su se vratili bez osvježavanja stranice.
- **Saldo u sučelju i na Blockscoutu:** Za `0xb2e15e94817ae53f4af855402b65d41f5ddd23f3` sučelje i Blockscout pokazuju 0 BOX. Za razvojni račun `0xc1c8f892cb797cc47a95951101a6d0d94d1e89c4` oboje pokazuju 50 BOX.
- **Broj dodjela:** Tablica prikazuje 1 redak, a [Etherscanova kartica Events](https://sepolia.etherscan.io/address/0x66A815018B7d33c50E1c24fe2BE47D8B4043C70e#events) prikazuje `Latest 1 Contract Event`.
- **Zašto čitanje salda ne otvara MetaMask:** `balanceOf` je read-only poziv (`eth_call`) preko providera. Ne šalje transakciju i ne treba potpis; MetaMask se traži samo za pristup računu pri spajanju.
- **Raspon događaja:** Povijest počinje od `blokObjave` (`12242499`), a ne od bloka 0: ugovor prije objave nije postojao, a javni RPC-ovi ograničavaju koliko blokova se smije pretraživati odjednom.


## Funkcije
- getEthereum() - provjerava dali postoji Metamask u browseru i vraća njegovu instancu/objekt; ako ga nema, vraća error
- getBrowserProvider() - kreira provider pri prvom callu, a zatim za svaki idući vrati spremljenu instancu
- resetBrowserProvider() - postavlja provider na undefined i tako ga zaboravlja; nakon toga će prethodna getBrowserProvider fnc kreirat provider, a ne samo vratit instancu
- getReadOnlyTokenContract() - napravi tokenov ugovor s adresom i ABI-jem fetchanim iz JSON-a i providerom, bez signera
- readWallerState() - čita chain ID i dostupne račune, vraća chain ID i prvu adresu ili prazan array ako nema računa
- requestWalletAccounts() - traži od metamaska pristup računima, ne vraća/ne sprema private key
- switchWalletNetwork(networkConfig) - pokušava prebacit Metamask na definirani network, ako network nije dodan, doda ga, pa retry-a prebacivanje
- subscribeToWalletEvents() - registrira listenere za promjenu računa i networka, pri promjeni mreže resetira provider i vraća funkciju za uklanjanje listenera
- TokenDeployment - nije funkcija, ali je exportani JSON objekt s podacima o tokenu (adress, chain ID, blok objave, ABI)