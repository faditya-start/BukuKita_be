# Implementation Plan - Belajar Blockchain (Hardhat)

Tujuan: Membangun pemahaman dasar tentang blockchain development menggunakan Hardhat, dimulai dari setup hingga deployment smart contract sederhana.

## Phase 1: Setup & Initialization
- [x] Install Hardhat (Done via `npm install hardhat`)
- [x] Initialize Hardhat Project Structure
  - Buat `hardhat.config.js`
  - Buat folder `contracts`, `scripts`, `test`
- [x] Verifikasi instalasi dengan `npx hardhat --version`

## Phase 2: Smart Contract Development
- [x] Buat Smart Contract pertama (`HelloBlockchain.sol`)
  - Definisi state variable
  - Fungsi Read/Write sederhana
- [ ] Compile Contract (`npx hardhat compile`)

## Phase 3: Testing
- [x] Buat script testing (`test/HelloBlockchain.js`)
- [ ] Jalankan test (`npx hardhat test`)

## Phase 4: Deployment
- [x] Buat deployment script (`scripts/deploy.js`)
- [ ] Jalankan deployment ke local network (`npx hardhat run scripts/deploy.js`)
