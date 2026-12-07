<script setup>
import { storeToRefs } from 'pinia'
import { useNovcanikStore } from './stores/novcanik'

const novcanik = useNovcanikStore()
const {
  adresa: account,
  chainId,
  moduleAddress,
  registered,
  careerActive,
  balance,
  allocationHistory,
  isHistoryLoading,
  historyError,
  tokenSymbol,
  tokenName,
  walletError,
  successMessage,
  transactionHash,
  matchId,
  opponent,
  result,
  recoveryAddress,
  lookupMatchId,
  matchStatus,
  isBusy,
  isRefreshing,
  deployedModuleAddress,
  isConnected,
  isOnSepolia,
  isOnLocalHardhat,
  isSupportedNetwork,
  hasModuleAddress,
  networkName,
  walletBalance,
  walletRole,
  formattedBalance,
  explorerBaseUrl,
} = storeToRefs(novcanik)
const {
  connectWallet,
  deployModule,
  switchToSepolia,
  switchToLocalHardhat,
  forgetLocalDeployment,
  refreshProfile,
  registerBoxer,
  reportMatch,
  recoverWallet,
  lookupMatch,
  expirePendingMatch,
} = novcanik
const RESULTS = novcanik.results
</script>

<template>
  <main class="page-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="BoxChain home">
        <span class="brand-mark" aria-hidden="true">B</span>
        <span>BoxChain</span>
      </a>
      <span class="network-pill" :class="{ 'network-pill-active': isSupportedNetwork }">
        <span class="network-dot" aria-hidden="true"></span>
        {{ networkName }}
      </span>
      <button
        v-if="!isConnected"
        class="button button-dark connect-button"
        type="button"
        @click="connectWallet"
      >
        Connect wallet
      </button>
      <a
        v-else-if="isOnSepolia"
        class="account-chip"
        :href="`https://sepolia.etherscan.io/address/${account}`"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ account.slice(0, 6) }}...{{ account.slice(-4) }}
        <span aria-hidden="true">↗</span>
      </a>
      <span v-else class="account-chip">
        {{ account.slice(0, 6) }}...{{ account.slice(-4) }}
      </span>
      <button
        v-if="isConnected && !isOnLocalHardhat"
        class="button button-dark connect-button"
        type="button"
        @click="switchToLocalHardhat"
      >
        Local Hardhat
      </button>
      <button
        v-else-if="isConnected && isOnLocalHardhat"
        class="button button-dark connect-button"
        type="button"
        @click="switchToSepolia"
      >
        Sepolia
      </button>
    </header>

    <section class="hero">
      <div>
        <p class="eyebrow">YOUR CAREER, ON-CHAIN</p>
        <h1>Every match<br />counts.</h1>
        <p class="hero-copy">
          Track your boxing career, report results together, and let every confirmed match update your BOX score.
        </p>
      </div>
      <div class="hero-art" aria-hidden="true">
        <span class="hero-ring ring-one"></span>
        <span class="hero-ring ring-two"></span>
        <span class="hero-ring ring-three"></span>
        <span class="hero-glove">B</span>
        <span class="hero-star">✳</span>
      </div>
    </section>

    <section v-if="isSupportedNetwork && !hasModuleAddress" class="notice notice-warning" role="status">
      <strong>No module deployed yet</strong>
      <span>Connect MetaMask on {{ networkName }} to deploy BoxChainModul. The connected wallet will pay transaction fees.</span>
    </section>

    <section v-if="isConnected && !hasModuleAddress" class="wallet-card wallet-card-standalone">
      <span class="card-label">CONNECTED WALLET</span>
      <p class="wallet-address">{{ account }}</p>
      <a v-if="isOnSepolia" :href="`${explorerBaseUrl}/address/${account}`" target="_blank" rel="noopener noreferrer">
        View on Etherscan <span aria-hidden="true">↗</span>
      </a>
      <span v-else>Local Hardhat node</span>
      <div class="wallet-readouts">
        <p><span>Token balance</span><strong>{{ walletBalance }}</strong></p>
        <p><span>Admin role</span><strong>{{ walletRole }}</strong></p>
      </div>
    </section>

    <section v-if="!isConnected" class="welcome-card">
      <div class="welcome-icon" aria-hidden="true">↗</div>
      <div>
        <h2>{{ hasModuleAddress ? 'Connect to your career' : 'Connect to deploy BoxChain' }}</h2>
        <p>
          {{ hasModuleAddress
              ? `Connect MetaMask on ${networkName} to register, view your BOX score, or report a match.`
              : 'Connect MetaMask on Sepolia or Local Hardhat. You will review and approve the deployment transaction in your wallet.' }}
        </p>
      </div>
      <button class="button button-primary" type="button" @click="connectWallet">Connect MetaMask</button>
    </section>

    <template v-else>
      <section v-if="isOnLocalHardhat && hasModuleAddress" class="notice notice-muted">
        <span>If the Hardhat node was restarted, its old deployment is gone. Clear the saved address to deploy again.</span>
        <button class="button button-small button-dark" type="button" @click="forgetLocalDeployment">
          Clear local deployment
        </button>
      </section>

      <section v-if="!isSupportedNetwork" class="notice notice-warning" role="status">
        <span>Choose Sepolia or Local Hardhat in MetaMask to continue.</span>
        <div class="network-switch-options">
          <button class="button button-small button-dark" type="button" @click="switchToSepolia">Switch to Sepolia</button>
          <button class="button button-small button-dark" type="button" @click="switchToLocalHardhat">Switch to Local Hardhat</button>
        </div>
      </section>

      <section v-else-if="!hasModuleAddress" class="action-card deploy-card">
        <div class="action-icon" aria-hidden="true">01</div>
        <div class="action-copy">
          <p class="eyebrow">{{ isOnLocalHardhat ? 'LOCAL HARDHAT DEPLOYMENT' : 'SEPOLIA DEPLOYMENT' }}</p>
          <h2>Deploy BoxChain contracts</h2>
          <p>
            This deploys BoxChainModul and its BoxToken from your connected wallet. Review the network and gas estimate
            in MetaMask before approving.
          </p>
        </div>
        <button class="button button-primary" type="button" :disabled="isBusy" @click="deployModule">
          {{ isBusy ? 'Confirm in wallet…' : 'Deploy contracts' }}
        </button>
      </section>

      <section v-else class="dashboard">
        <div class="overview-grid">
          <article class="score-card">
            <div class="score-card-top">
              <span class="card-label">YOUR BOX SCORE</span>
              <span v-if="isRefreshing" class="subtle-label">Refreshing…</span>
              <button v-else class="text-button" type="button" @click="refreshProfile">Refresh</button>
            </div>
            <p class="score-value">{{ registered ? formattedBalance : '—' }}</p>
            <div class="score-card-bottom">
              <span>{{ registered ? tokenName : 'Register to start your career' }}</span>
              <span v-if="registered" class="career-status" :class="{ inactive: !careerActive }">
                <span class="status-dot" aria-hidden="true"></span>
                {{ careerActive ? 'Career active' : 'Career complete' }}
              </span>
            </div>
          </article>
          <article class="wallet-card">
            <span class="card-label">CONNECTED WALLET</span>
            <p class="wallet-address">{{ account }}</p>
            <a v-if="isOnSepolia" :href="`${explorerBaseUrl}/address/${account}`" target="_blank" rel="noopener noreferrer">
              View on Etherscan <span aria-hidden="true">↗</span>
            </a>
            <span v-else>Local Hardhat node</span>
            <div class="wallet-readouts">
              <p><span>Token balance</span><strong>{{ walletBalance }}</strong></p>
              <p><span>Admin role</span><strong>{{ walletRole }}</strong></p>
            </div>
          </article>
        </div>

        <section v-if="!registered" class="action-card register-card">
          <div class="action-icon" aria-hidden="true">01</div>
          <div class="action-copy">
            <p class="eyebrow">START HERE</p>
            <h2>Register as a boxer</h2>
            <p>Registration creates your on-chain career and awards your initial 50 BOX score.</p>
          </div>
          <button class="button button-primary" type="button" :disabled="isBusy" @click="registerBoxer">
            {{ isBusy ? 'Confirm in wallet…' : 'Register boxer' }}
          </button>
        </section>

        <template v-else>
          <section v-if="careerActive" class="action-card match-card">
            <div class="action-copy">
              <p class="eyebrow">MATCH REPORT</p>
              <h2>Report a result</h2>
              <p>Both boxers must report matching outcomes before score changes are applied.</p>
            </div>
            <form class="match-form" @submit.prevent="reportMatch">
              <div class="form-field">
                <label for="match-id">Match ID</label>
                <input id="match-id" v-model="matchId" inputmode="numeric" placeholder="e.g. 1042" required />
              </div>
              <div class="form-field form-field-wide">
                <label for="opponent">Opponent wallet</label>
                <input
                  id="opponent"
                v-model="opponent"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                placeholder="0x..."
                required
              />
            </div>
            <div class="form-field">
              <label for="result">Your result</label>
              <select id="result" v-model.number="result">
                <option v-for="matchResult in RESULTS" :key="matchResult.value" :value="matchResult.value">
                  {{ matchResult.label }}
                </option>
              </select>
            </div>
            <button class="button button-primary form-submit" type="submit" :disabled="isBusy">
              {{ isBusy ? 'Confirm in wallet…' : 'Submit match report' }}
            </button>
          </form>
          </section>
          <section v-else class="notice notice-muted">
            Your career has ended because your BOX score reached zero. You can still recover your wallet.
          </section>

          <div class="secondary-grid">
            <section class="action-card compact-card">
              <div class="action-copy">
                <p class="eyebrow">MATCH STATUS</p>
                <h2>Check a match</h2>
                <p>See whether both participants have submitted their reports.</p>
              </div>
              <form class="inline-form" @submit.prevent="lookupMatch">
                <label class="sr-only" for="lookup-id">Match ID to check</label>
                <input id="lookup-id" v-model="lookupMatchId" inputmode="numeric" placeholder="Match ID" required />
                <button class="button button-dark" type="submit">Check</button>
              </form>
              <div v-if="matchStatus" class="match-status" role="status">
                <template v-if="matchStatus.exists">
                  <strong>{{ matchStatus.completed ? 'Match confirmed' : 'Waiting for opponent' }}</strong>
                  <span>{{ matchStatus.boxer1.slice(0, 6) }}… reported {{ matchStatus.result1 }}</span>
                  <span v-if="matchStatus.completed">{{ matchStatus.boxer2.slice(0, 6) }}… reported {{ matchStatus.result2 }}</span>
                  <template v-if="!matchStatus.completed">
                    <span>Anyone can cancel this report if the second report is not submitted within 7 days.</span>
                    <button class="button button-dark" type="button" :disabled="isBusy" @click="expirePendingMatch">
                      Cancel expired report
                    </button>
                  </template>
                </template>
                <strong v-else>No report found for match {{ matchStatus.id }}.</strong>
              </div>
            </section>

            <section class="action-card compact-card recovery-card">
              <div class="action-copy">
                <p class="eyebrow">WALLET RECOVERY</p>
                <h2>Move your career</h2>
                <p>Authorize from this wallet to move your registration and BOX balance.</p>
              </div>
              <form class="inline-form" @submit.prevent="recoverWallet">
                <label class="sr-only" for="recovery-address">New wallet address</label>
                <input
                  id="recovery-address"
                  v-model="recoveryAddress"
                  autocomplete="off"
                  autocapitalize="off"
                  spellcheck="false"
                  placeholder="New wallet address"
                  required
                />
                <button class="button button-dark" type="submit" :disabled="isBusy">
                  {{ isBusy ? 'Confirm…' : 'Recover' }}
                </button>
              </form>
            </section>
          </div>
        </template>
      </section>
    </template>

    <section v-if="isConnected && isOnSepolia" class="action-card allocation-history">
      <div class="action-copy">
        <p class="eyebrow">ON-CHAIN EVENTS</p>
        <h2>BOX allocation history</h2>
        <p>Token transfer events read from the deployment block, newest first.</p>
      </div>
      <p v-if="historyError" class="feedback feedback-error" role="alert">
        Unable to load allocation history: {{ historyError }}
      </p>
      <p v-else-if="isHistoryLoading" class="subtle-label">Loading allocation history…</p>
      <div v-else-if="allocationHistory.length" class="allocation-table-wrap">
        <table class="allocation-table">
          <thead>
            <tr>
              <th scope="col">Member</th>
              <th scope="col">Amount</th>
              <th scope="col">Reason</th>
              <th scope="col">Block</th>
              <th scope="col">Transaction</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="allocation in allocationHistory"
              :key="`${allocation.hashTransakcije}-${allocation.brojBloka}-${allocation.clan}`"
            >
              <td>
                <a
                  :href="`${explorerBaseUrl}/address/${allocation.clan}`"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ allocation.clan.slice(0, 6) }}…{{ allocation.clan.slice(-4) }}
                </a>
              </td>
              <td>{{ allocation.iznos }} BOX</td>
              <td>{{ allocation.razlog }}</td>
              <td>
                <a
                  :href="`${explorerBaseUrl}/block/${allocation.brojBloka}`"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ allocation.brojBloka }}
                </a>
              </td>
              <td>
                <a
                  :href="`${explorerBaseUrl}/tx/${allocation.hashTransakcije}`"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ allocation.hashTransakcije.slice(0, 10) }}…
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="subtle-label">No BOX transfer events found since token deployment.</p>
    </section>

    <p v-if="novcanik.greska" class="feedback feedback-error" role="alert">{{ novcanik.greska }}</p>
    <p v-if="walletError" class="feedback feedback-error" role="alert">{{ walletError }}</p>
    <div v-if="successMessage" class="feedback feedback-success" role="status">
      <p>{{ successMessage }}</p>
      <p v-if="deployedModuleAddress" class="deployed-address">
        Module address:
        <a v-if="isOnSepolia"
          :href="`${explorerBaseUrl}/address/${deployedModuleAddress}`"
          target="_blank"
          rel="noopener noreferrer"
        >{{ deployedModuleAddress }} <span aria-hidden="true">↗</span></a>
        <code v-else>{{ deployedModuleAddress }}</code>
      </p>
      <p v-if="deployedModuleAddress && isOnLocalHardhat" class="deployment-instructions">
        This local deployment address is saved in this browser for the Hardhat network.
      </p>
      <p v-else-if="deployedModuleAddress && isOnSepolia" class="deployment-instructions">
        It is saved in this browser. To use it in another browser, add
        <code>VITE_BOXCHAIN_MODULE_ADDRESS={{ deployedModuleAddress }}</code>
        to <code>frontend/.env.local</code> and restart Vite.
      </p>
      <a
        v-if="transactionHash && isOnSepolia"
        :href="`${explorerBaseUrl}/tx/${transactionHash}`"
        target="_blank"
        rel="noopener noreferrer"
      >
        View transaction <span aria-hidden="true">↗</span>
      </a>
      <p v-else-if="transactionHash" class="deployment-instructions">Transaction: <code>{{ transactionHash }}</code></p>
    </div>
    <div v-else-if="transactionHash" class="feedback feedback-success" role="status">
      <p>Transaction confirmed.</p>
      <a v-if="isOnSepolia" :href="`${explorerBaseUrl}/tx/${transactionHash}`" target="_blank" rel="noopener noreferrer">
        View transaction <span aria-hidden="true">↗</span>
      </a>
      <p v-else class="deployment-instructions">Transaction: <code>{{ transactionHash }}</code></p>
    </div>

    <footer class="page-footer">
      <span>BOXCHAIN · {{ networkName.toUpperCase() }}</span>
      <span>Transactions are signed in your wallet. Never share your recovery phrase or private keys.</span>
    </footer>
  </main>
</template>
