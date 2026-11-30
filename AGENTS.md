# Pravila projekta

## Projekt
- Naziv: BoxChain
- Zajednica: nije definirana u specifikaciji
- Opis: aplikacija prati boksačke karijere i BOX score na lancu za registrirane boksače koji prijavljuju i potvrduju rezultate meceva.

## Trenutni stack
- Frontend: Vue 3 s `<script setup>`, Pinia i Vite u mapi `frontend/`
- Frontend biblioteke: ethers v6 i MetaMask provider
- Ugovori: Solidity `^0.8.24` i OpenZeppelin Contracts 5.x
- Razvoj: Hardhat 3 u ESM/JavaScript obliku
- Testovi: Mocha i ethers v6 kroz `hardhat test`
- Mreze: Sepolia (`11155111`) i lokalni Hardhat (`31337`)

## Struktura i odgovornosti
- `contracts/`: `BoxChainModul.sol` upravlja registracijama, mečevima i oporavkom novčanika; `BoxChainToken.sol` je ERC-20 token `BoxToken`/`BOX` s 18 decimala.
- `IBoxChainModul.sol` i `IBoxChainToken.sol`: javni interfejsi ugovora.
- `test/`: Mocha testovi ugovora i sigurnosnih ogranicenja.
- `frontend/src/App.vue`: trenutna Vue logika i prikaz; koristi `BrowserProvider`, `Contract` i `ContractFactory`.
- `frontend/src/main.js`: pokrece Vue i Pinia.
- `frontend/src/generated/`: generirani artefakt ugovora; ne uredjivati rucno.
- `frontend/scripts/generate-contract-artifact.js`: generira frontend artefakt iz Hardhat builda.
- `scripts/`: lokalne Hardhat skripte za deploy, registraciju i testno financiranje.
- `docs/SPEC.md`: izvor zahtjeva i kriterija prihvacanja; `docs/SIGURNOST.md`: sigurnosni model i prijetnje.

## Pravila rada
- Prije pisanja koda predlozi kratak plan i pričekaj potvrdu.
- Mijenjaj samo datoteke potrebne za zadatak.
- Ne dodaj nove biblioteke bez pitanja.
- Svaka nova funkcija ugovora mora imati pozitivne i negativne testove.
- Dokazati testom svaku promjenu funkcionalnosti ugovora.
- Poruke u `require` i `revert` pisati bez dijakritike.
- Nikad ne zahtijevaj, ne ispisuj i ne spremaj privatne kljuceve ili druge tajne.
- Za slanje ETH-a koristi `call` s provjerom uspjeha, nikad `transfer`.
- Drzi skripte za rad s ETH i lancom u frontend kodu gdje je to prikladno; ne gomila ih u backend mapi.
- Frontend sadržaj i poruke korisniku pisati na engleskom jeziku.
- Na kraju ukratko objasni sto je promijenjeno i zasto.

## Hardhat i testiranje
- Root projekt koristi Hardhat 3 ESM konfiguraciju iz `hardhat.config.js`.
- Pri kompilaciji i testiranju koristiti Hardhat, ne povijesne Hardhat 2 API-je.
- Test deploys raditi s `network.create()` i `ethers.deployContract(...)`.
- Lokalna mreza je samo `localhost` (`http://127.0.0.1:8545`); restart `npx hardhat node` resetira lanac i deployment.
- Ugovorni artefakti u `frontend/src/generated/` moraju se ponovno generirati prije frontend pokretanja/builda.
- Radna provjera:
  - `npm test`
  - `npm --prefix frontend run dev`
  - `npm --prefix frontend run build`

## Ugovorna pravila BoxChain
- `BoxChainModul` pri deployu stvara i posjeduje `BoxChainToken`; frontend adresu tokena cita iz modula.
- Registracija daje točno 50 BOX i jednom aktivira adresu karijere.
- Adrese se ne smiju ponovo registrirati nakon oporavka ili ranije korištenja.
- Match ID-ovi ostaju trajno rezervirani nakon potvrde; nepotvrđena prijava istječe nakon 7 dana.
- Samostalni ERC-20 prijenosi i `transferFrom` izvan modula nisu dozvoljeni.
- Pobjeda prenosi najviše 5 BOX gubitnika pobjedniku i stvara dodatnih 1 BOX pobjedniku.
- Ako gubitnik ima manje od 5 BOX, prijenos koristi cijeli njegov preostali saldo.
- Remi ne mijenja salda.
- Oporavak novčanika zahtijeva potpis vlasnika trenutne adrese, novu nekorištenu adresu i nedostatak vlastitih prijava na čekanju.
- Ne dodavati administratorsku ulogu, manualno izdavanje tokena, spaljivanje ili samostalne P2P prijenose.

## Frontend pravila
- Mrežu i blockchain stanje čitati iz MetaMaska; podržati samo Sepolia i Local Hardhat.
- Sačuvana adresa modula mora biti odvojena po chain ID-u i validirana pomoću ethers `isAddress`.
- Adresa Sepolia modula može doći iz `VITE_BOXCHAIN_MODULE_ADDRESS`.
- Nove transakcije moraju koristiti potpisani signer MetaMaska i obraditi odbijene zahtjeve i česte greške ugovora.
- Deploy iz frontenda mora stvoriti modul i token; frontend ne smije zahtijevati ili prikazivati privatne kljuceve.
- Koristiti Pinia samo ako stanje postane dovoljno slozeno da opravda store; ne uvoditi ga samo radi uvodjenja.
