(() => {
  "use strict";

  const ICON_PATHS = {
    users: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="7" cy="6.5" r="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 14.5C2.5 12.3 4.5 10.8 7 10.8C9.5 10.8 11.5 12.3 11.5 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12.5" cy="7" r="2" stroke="currentColor" stroke-width="1.4"/><path d="M13 11C14.6 11.3 15.8 12.5 15.8 14.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    mic: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="6.5" y="2.5" width="5" height="8" rx="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M4 8.5C4 11.3 6.2 13.5 9 13.5C11.8 13.5 14 11.3 14 8.5M9 13.5V16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    briefcase: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="5.5" width="13" height="9.5" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 5.5V4C6.5 3.4 6.9 3 7.5 3H10.5C11.1 3 11.5 3.4 11.5 4V5.5M2.5 9.5H15.5" stroke="currentColor" stroke-width="1.5"/></svg>`,
    coffee: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3.5 6H12.5V11C12.5 13.2 10.7 15 8.5 15H7.5C5.3 15 3.5 13.2 3.5 11V6Z" stroke="currentColor" stroke-width="1.5"/><path d="M12.5 7H14C15.1 7 16 7.9 16 9C16 10.1 15.1 11 14 11H12.5" stroke="currentColor" stroke-width="1.5"/></svg>`,
    truck: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2" y="4.5" width="9" height="7.5" rx="1.2" stroke="currentColor" stroke-width="1.5"/><path d="M11 7H13.8L16 9.5V12H11V7Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="5.2" cy="13.2" r="1.5" stroke="currentColor" stroke-width="1.5"/><circle cx="13.2" cy="13.2" r="1.5" stroke="currentColor" stroke-width="1.5"/></svg>`
  };

  const state = {
    currentScreen: "splash",
    saldoHidden: false,
    walletExpanded: false,
    notifEnabled: true,
    periodeIndex: 0,
    periodes: ["2026/2027", "2025/2026"],
    reportPeriodIndex: 0,
    reportPeriods: [
      {
        label: "Mei 2026",
        slug: "Mei_2026",
        surplus: "+11,8 jt",
        inTxt: "Rp 18,20 jt",
        outTxt: "Rp 6,35 jt",
        startTxt: "Rp 13,00 jt",
        endTxt: "Rp 24,85 jt",
        outTotalFmt: "Rp 6.350.000",
        peakWeek: 0,
        weeks: [
          { val: "Rp 8,2 jt", h: 58 },
          { val: "3,5 jt", h: 34 },
          { val: "1,5 jt", h: 20 },
          { val: "5,0 jt", h: 44 }
        ],
        insights: [
          "Puncak kas masuk Minggu 1 dari hibah kampus",
          "Minggu 2 didominasi iuran rutin anggota aktif",
          "Minggu 3 arus kas masuk dari penjualan danus",
          "Minggu 4 pelunasan sponsor Bank Mandiri"
        ],
        categories: [
          { pct: "50,4%", cat: "Acara & Seminar (5)", amt: "Rp 3.200.000" },
          { pct: "29,1%", cat: "Operasional (8)", amt: "Rp 1.850.000" },
          { pct: "13,9%", cat: "Konsumsi Rapat (4)", amt: "Rp 880.000" },
          { pct: "6,6%", cat: "Logistik (1 nota)", amt: "Rp 420.000" }
        ]
      },
      {
        label: "April 2026",
        slug: "April_2026",
        surplus: "+4,2 jt",
        inTxt: "Rp 9,40 jt",
        outTxt: "Rp 5,20 jt",
        startTxt: "Rp 8,80 jt",
        endTxt: "Rp 13,00 jt",
        outTotalFmt: "Rp 5.200.000",
        peakWeek: 1,
        weeks: [
          { val: "2,1 jt", h: 28 },
          { val: "Rp 4,1 jt", h: 56 },
          { val: "1,8 jt", h: 24 },
          { val: "1,4 jt", h: 20 }
        ],
        insights: [
          "Minggu 1 April pemasukan iuran awal periode",
          "Puncak kas masuk Minggu 2 dari dana seminar orientasi",
          "Minggu 3 April iuran divisi akademik",
          "Minggu 4 April penutupan kas periode April"
        ],
        categories: [
          { pct: "46,2%", cat: "Acara & Seminar (4)", amt: "Rp 2.400.000" },
          { pct: "30,8%", cat: "Operasional (6)", amt: "Rp 1.600.000" },
          { pct: "15,4%", cat: "Konsumsi Rapat (5)", amt: "Rp 800.000" },
          { pct: "7,6%", cat: "Logistik (2 nota)", amt: "Rp 400.000" }
        ]
      },
      {
        label: "Maret 2026",
        slug: "Maret_2026",
        surplus: "+2,9 jt",
        inTxt: "Rp 7,60 jt",
        outTxt: "Rp 4,70 jt",
        startTxt: "Rp 5,90 jt",
        endTxt: "Rp 8,80 jt",
        outTotalFmt: "Rp 4.700.000",
        peakWeek: 3,
        weeks: [
          { val: "1,4 jt", h: 22 },
          { val: "1,9 jt", h: 30 },
          { val: "1,1 jt", h: 18 },
          { val: "Rp 3,2 jt", h: 54 }
        ],
        insights: [
          "Minggu 1 Maret iuran rutin gelombang pertama",
          "Minggu 2 Maret pemasukan bazar buku kampus",
          "Minggu 3 Maret penjualan merchandise angkatan",
          "Puncak kas masuk Minggu 4 dari subsidi kemahasiswaan"
        ],
        categories: [
          { pct: "42,6%", cat: "Acara & Seminar (3)", amt: "Rp 2.000.000" },
          { pct: "31,9%", cat: "Operasional (7)", amt: "Rp 1.500.000" },
          { pct: "17,0%", cat: "Konsumsi Rapat (4)", amt: "Rp 800.000" },
          { pct: "8,5%", cat: "Logistik (2 nota)", amt: "Rp 400.000" }
        ]
      },
      {
        label: "Februari 2026",
        slug: "Februari_2026",
        surplus: "+1,8 jt",
        inTxt: "Rp 5,10 jt",
        outTxt: "Rp 3,30 jt",
        startTxt: "Rp 4,10 jt",
        endTxt: "Rp 5,90 jt",
        outTotalFmt: "Rp 3.300.000",
        peakWeek: 0,
        weeks: [
          { val: "Rp 2,3 jt", h: 52 },
          { val: "1,1 jt", h: 26 },
          { val: "0,9 jt", h: 20 },
          { val: "0,8 jt", h: 18 }
        ],
        insights: [
          "Puncak kas masuk Minggu 1 dari serah terima kas periode baru",
          "Minggu 2 Februari iuran awal pengurus inti",
          "Minggu 3 Februari pemasukan danus rapat kerja",
          "Minggu 4 Februari pelunasan iuran divisi"
        ],
        categories: [
          { pct: "39,4%", cat: "Acara & Seminar (2)", amt: "Rp 1.300.000" },
          { pct: "36,4%", cat: "Operasional (5)", amt: "Rp 1.200.000" },
          { pct: "15,1%", cat: "Konsumsi Rapat (3)", amt: "Rp 500.000" },
          { pct: "9,1%", cat: "Logistik (1 nota)", amt: "Rp 300.000" }
        ]
      }
    ],
    saldoBca: 23600000,
    saldoTunai: 1250000,
    baseIn: 18200000,
    baseOut: 6350000,
    ledgerFilter: "all",
    searchQuery: "",
    formType: "in",
    formNominal: 1500000,
    formCategory: "Iuran",
    formPos: "Iuran Rutin Anggota",
    posList: [
      { cat: "Iuran", pos: "Iuran Rutin Anggota", locked: true },
      { cat: "Sponsor", pos: "Dana Sponsor & Hibah", locked: true },
      { cat: "Operasional", pos: "Operasional Sekretariat", locked: true },
      { cat: "Acara", pos: "Acara & Seminar", locked: true }
    ],
    formAccountIndex: 0,
    bank: {
      name: "BCA",
      number: "8821",
      holder: "HIMA Informatika",
      qrisEnabled: true,
      qrisName: "QRIS Himpunan"
    },
    uploadedFile: { name: "Nota Transfer BCA (340 KB)", valid: true },
    activeReceiptTx: null,
    transactions: [
      {
        id: "KRS-20260518-0042",
        day: "Hari Ini, 18 Mei 2026",
        title: "Iuran Kas Anggota Mei",
        sub: "Iuran Rutin, 14:20 WIB",
        pos: "Iuran Rutin Anggota",
        via: "BCA",
        account: "Rekening BCA (8821)",
        time: "18 Mei 2026, 14:20 WIB",
        file: "Nota Transfer BCA (340 KB)",
        amount: 1500000,
        type: "in",
        hasReceipt: true,
        icon: "users"
      },
      {
        id: "KRS-20260518-0041",
        day: "Hari Ini, 18 Mei 2026",
        title: "Konsumsi Rapat Pleno",
        sub: "Konsumsi, 10:05 WIB",
        pos: "Konsumsi Rapat",
        via: "Kas Tunai",
        account: "Kas Tunai Sekretariat",
        time: "18 Mei 2026, 10:05 WIB",
        file: "Struk Katering Kampus (210 KB)",
        amount: 420000,
        type: "out",
        hasReceipt: true,
        icon: "coffee"
      },
      {
        id: "KRS-20260517-0040",
        day: "Minggu, 17 Mei 2026",
        title: "Sewa Sound System",
        sub: "Acara Seminar, Nota sah",
        pos: "Acara & Seminar",
        via: "BCA",
        account: "Rekening BCA (8821)",
        time: "17 Mei 2026, 16:45 WIB",
        file: "Kuitansi Audio Pro (410 KB)",
        amount: 850000,
        type: "out",
        hasReceipt: true,
        icon: "mic"
      },
      {
        id: "KRS-20260517-0039",
        day: "Minggu, 17 Mei 2026",
        title: "Logistik & Cetak Proposal",
        sub: "Operasional, Nota sah",
        pos: "Operasional Sekretariat",
        via: "Kas Tunai",
        account: "Kas Tunai Sekretariat",
        time: "17 Mei 2026, 09:12 WIB",
        file: "Nota Percetakan (190 KB)",
        amount: 180000,
        type: "out",
        hasReceipt: true,
        icon: "truck"
      },
      {
        id: "KRS-20260515-0038",
        day: "Jumat, 15 Mei 2026",
        title: "Sponsor Bank Mandiri",
        sub: "Dana Sponsor, Kontrak",
        pos: "Dana Sponsor & Hibah",
        via: "BCA",
        account: "Rekening BCA (8821)",
        time: "15 Mei 2026, 11:30 WIB",
        file: "Bukti Transfer Sponsor (520 KB)",
        amount: 5000000,
        type: "in",
        hasReceipt: true,
        icon: "briefcase"
      },
      {
        id: "KRS-20260515-0037",
        day: "Jumat, 15 Mei 2026",
        title: "Danus Merchandise",
        sub: "Dana Usaha Himpunan",
        pos: "Dana Usaha Himpunan",
        via: "QRIS",
        account: "QRIS Himpunan",
        time: "15 Mei 2026, 18:10 WIB",
        file: "Rekap Settlement QRIS (280 KB)",
        amount: 2150000,
        type: "in",
        hasReceipt: true,
        icon: "users"
      }
    ]
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const screens = {
    splash: $("#screen-splash"),
    home: $("#screen-home"),
    form: $("#screen-form"),
    receipt: $("#screen-receipt"),
    ledger: $("#screen-ledger"),
    report: $("#screen-report"),
    profile: $("#screen-profile")
  };

  const dock = $("#floating-dock");
  const toastEl = $("#app-toast");
  const toastTextEl = $("#app-toast-text");
  let toastTimer = null;
  let splashTimers = [];

  const STORAGE_KEY = "karsa_app_state_v1";
  const MONTHS_ID = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  function saveState() {
    try {
      const payload = {
        saldoHidden: state.saldoHidden,
        notifEnabled: state.notifEnabled,
        periodeIndex: state.periodeIndex,
        periodes: state.periodes,
        posList: state.posList,
        bank: state.bank,
        reportPeriodIndex: state.reportPeriodIndex,
        reportPeriods: state.reportPeriods,
        saldoBca: state.saldoBca,
        saldoTunai: state.saldoTunai,
        baseIn: state.baseIn,
        baseOut: state.baseOut,
        transactions: state.transactions
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.saldoHidden === "boolean") state.saldoHidden = saved.saldoHidden;
      if (typeof saved.notifEnabled === "boolean") state.notifEnabled = saved.notifEnabled;
      if (Array.isArray(saved.periodes) && saved.periodes.length) state.periodes = saved.periodes;
      if (Array.isArray(saved.posList) && saved.posList.length) state.posList = saved.posList;
      if (saved.bank && typeof saved.bank.name === "string") {
        state.bank = { ...state.bank, ...saved.bank };
      }
      if (typeof saved.periodeIndex === "number" && saved.periodeIndex < state.periodes.length) {
        state.periodeIndex = saved.periodeIndex;
      }
      if (Array.isArray(saved.reportPeriods) && saved.reportPeriods.length) {
        state.reportPeriods = saved.reportPeriods;
      }
      if (typeof saved.reportPeriodIndex === "number" && saved.reportPeriodIndex < state.reportPeriods.length) {
        state.reportPeriodIndex = saved.reportPeriodIndex;
      }
      if (typeof saved.saldoBca === "number") state.saldoBca = saved.saldoBca;
      if (typeof saved.saldoTunai === "number") state.saldoTunai = saved.saldoTunai;
      if (typeof saved.baseIn === "number") state.baseIn = saved.baseIn;
      if (typeof saved.baseOut === "number") state.baseOut = saved.baseOut;
      if (Array.isArray(saved.transactions) && saved.transactions.length) {
        state.transactions = saved.transactions;
      }
    } catch {
      // Ignore malformed storage
    }
  }

  function getAccountsList() {
    const list = [
      `Rekening ${state.bank.name} (${state.bank.number})`,
      "Kas Tunai Sekretariat"
    ];
    if (state.bank.qrisEnabled) {
      list.push(state.bank.qrisName || "QRIS Himpunan");
    }
    return list;
  }

  function formatFileSize(bytes) {
    if (bytes >= 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(1).replace(".", ",") + " MB";
    }
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
  }

  function formatRupiah(num) {
    return "Rp " + Math.abs(Math.round(num)).toLocaleString("id-ID");
  }

  function formatShortJt(num) {
    const jt = num / 1000000;
    return "Rp " + jt.toFixed(jt >= 10 ? 1 : 2).replace(".", ",") + " jt";
  }

  function showToast(msg) {
    toastTextEl.textContent = msg;
    toastEl.hidden = false;
    toastEl.classList.remove("is-showing");
    void toastEl.offsetWidth;
    toastEl.classList.add("is-showing");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
      toastEl.classList.remove("is-showing");
    }, 2200);
  }

  function clearSplashTimers() {
    splashTimers.forEach(t => clearTimeout(t));
    splashTimers = [];
  }

  function runSplashSequence() {
    clearSplashTimers();
    const sp = screens.splash;
    const progressBar = $("#splash-progressbar");
    const statusText = $("#splash-status-text");

    sp.hidden = false;
    sp.classList.remove("is-beat-2", "is-beat-3", "is-curtain-exit");
    progressBar.setAttribute("aria-valuenow", "14");
    statusText.textContent = "Memuat buku kas & periode aktif...";
    dock.hidden = true;

    // Pre-reveal Home underneath so curtain lift reveals Home seamlessly
    screens.home.hidden = false;
    state.currentScreen = "splash";

    splashTimers.push(setTimeout(() => {
      sp.classList.add("is-beat-2");
    }, 180));

    splashTimers.push(setTimeout(() => {
      sp.classList.add("is-beat-3");
      progressBar.setAttribute("aria-valuenow", "100");
      statusText.textContent = "Buku kas Mei 2026 siap dibuka";
    }, 820));

    splashTimers.push(setTimeout(() => {
      enterAppFromSplash();
    }, 1820));
  }

  function enterAppFromSplash() {
    clearSplashTimers();
    const sp = screens.splash;
    sp.classList.add("is-curtain-exit");
    navigateTo("home");
    splashTimers.push(setTimeout(() => {
      sp.hidden = true;
      sp.classList.remove("is-curtain-exit");
    }, 480));
  }

  function navigateTo(target) {
    state.currentScreen = target;
    Object.entries(screens).forEach(([key, el]) => {
      if (key === "splash") return;
      el.hidden = key !== target;
    });

    const dockScreens = ["home", "ledger", "report", "profile"];
    dock.hidden = !dockScreens.includes(target);

    $$(".dock-btn", dock).forEach(btn => {
      const isAct = btn.dataset.nav === target;
      btn.classList.toggle("is-active", isAct);
      if (isAct) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    if (target === "form") {
      screens.form.classList.remove("is-entering");
      void screens.form.offsetWidth;
      screens.form.classList.add("is-entering");
    }

    if (target === "report") {
      const chartCard = $("#report-chart-card");
      chartCard.classList.remove("is-bars-ready");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => chartCard.classList.add("is-bars-ready"));
      });
    }
  }

  function renderBalances() {
    const total = state.saldoBca + state.saldoTunai;
    const masked = state.saldoHidden;
    const expanded = state.walletExpanded;

    const homeBal = $("#home-balance-text");
    const homeSub = $("#home-balance-sub");
    const homeTitle = $("#wallet-card-title");
    const homeBadge = $("#wallet-card-badge");
    const homeCaption = $("#wallet-card-caption");
    const peekTitle = $("#wallet-peek-title");
    const peekVal = $("#wallet-peek-value");

    if (expanded) {
      peekTitle.textContent = "Kas Tunai Sekretariat (Brankas)";
      peekVal.textContent = masked ? "Rp ******" : formatRupiah(state.saldoTunai);
      homeTitle.textContent = `Rekening Utama ${state.bank.name} (${state.bank.number})`;
      homeBadge.textContent = "Ketuk Lipat";
      homeCaption.textContent = `Rekening Bank ${state.bank.holder}`;
      homeBal.textContent = masked ? "Rp ********" : formatRupiah(state.saldoBca);
      homeSub.textContent = masked
        ? "Ketuk ikon mata untuk tampilkan saldo"
        : `Total Gabungan Kas: ${formatRupiah(total)}`;
    } else {
      peekTitle.textContent = "Kas Tunai Sekretariat";
      peekVal.textContent = masked ? "Rp ******" : formatRupiah(state.saldoTunai);
      homeTitle.textContent = "KARSA Buku Kas Utama";
      homeBadge.textContent = "Terverifikasi";
      homeCaption.textContent = "Total Saldo Kas Aktif Saat Ini";
      homeBal.textContent = masked ? "Rp ********" : formatRupiah(total);
      homeSub.textContent = masked
        ? "Ketuk ikon mata untuk tampilkan saldo"
        : `${state.bank.name} ${formatShortJt(state.saldoBca)} | Tunai ${formatShortJt(state.saldoTunai)}`;
    }

    homeBal.classList.toggle("is-masked", masked);
    $("#wallet-stack").classList.toggle("is-expanded", expanded);
    $("#btn-wallet-peek").setAttribute("aria-expanded", String(expanded));

    // Sync Profile Bank & QRIS Card
    $("#profile-bank-label").textContent = `Rekening Utama ${state.bank.name}`;
    $("#profile-bank-num").textContent = `Rekening ${state.bank.number}`;
    $("#profile-qris-status").textContent = state.bank.qrisEnabled
      ? `${state.bank.qrisName || "QRIS Himpunan"} Aktif`
      : "QRIS Nonaktif";
    const profBal = $("#profile-bca-balance");
    profBal.textContent = masked ? "Rp ********" : formatRupiah(state.saldoBca);
    profBal.classList.toggle("is-masked", masked);
    $("#profile-cash-sub").textContent = masked
      ? "Kas Tunai: Rp ******"
      : `Kas Tunai: ${formatRupiah(state.saldoTunai)}`;

    // Sync both Eye buttons
    ["#btn-toggle-saldo-home", "#btn-toggle-saldo-profile"].forEach(sel => {
      const btn = $(sel);
      btn.setAttribute("aria-pressed", String(masked));
      btn.setAttribute("aria-label", masked ? "Tampilkan saldo" : "Sembunyikan saldo");
      $(".icon-eye-off", btn).toggleAttribute("hidden", masked);
      $(".icon-eye-on", btn).toggleAttribute("hidden", !masked);
    });

    // Update Home Masuk/Keluar mini strip
    $("#home-total-in").textContent = "+" + formatShortJt(state.baseIn);
    $("#home-total-out").textContent = "-" + formatShortJt(state.baseOut);
  }

  function toggleSaldoPrivacy() {
    state.saldoHidden = !state.saldoHidden;
    renderBalances();
    saveState();
  }

  function toggleWalletExpand() {
    state.walletExpanded = !state.walletExpanded;
    renderBalances();
  }

  function createTxRowElement(tx, showVia = false) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tx-row";
    const sign = tx.type === "in" ? "+" : "-";
    btn.innerHTML = `
      <span class="tx-row__left">
        <span class="tx-row__icon ${tx.type === "in" ? "tx-row__icon--in" : ""}">${ICON_PATHS[tx.icon] || ICON_PATHS.users}</span>
        <span class="tx-row__copy">
          <span class="tx-row__title"></span>
          <span class="tx-row__sub"></span>
        </span>
      </span>
      <span class="tx-row__right">
        <span class="tx-row__amt ${tx.type === "in" ? "tx-row__amt--in" : ""}"></span>
        ${showVia ? `<span class="tx-row__via"></span>` : ""}
      </span>
    `;
    $(".tx-row__title", btn).textContent = tx.title;
    $(".tx-row__sub", btn).textContent = tx.sub;
    $(".tx-row__amt", btn).textContent = `${sign}${formatRupiah(tx.amount)}`;
    if (showVia) $(".tx-row__via", btn).textContent = tx.via;
    btn.addEventListener("click", () => openReceipt(tx));
    return btn;
  }

  function renderHomeTransactions() {
    const wrap = $("#home-tx-list");
    wrap.innerHTML = "";
    state.transactions.slice(0, 4).forEach(tx => {
      wrap.appendChild(createTxRowElement(tx, false));
    });
  }

  function renderLedger() {
    const container = $("#ledger-days-container");
    const emptyCard = $("#ledger-empty-card");
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = state.transactions.filter(tx => {
      if (state.ledgerFilter === "in" && tx.type !== "in") return false;
      if (state.ledgerFilter === "out" && tx.type !== "out") return false;
      if (state.ledgerFilter === "missing" && tx.hasReceipt) return false;
      if (q) {
        const hay = `${tx.title} ${tx.sub} ${tx.pos} ${tx.via}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
      emptyCard.hidden = false;
      if (state.ledgerFilter === "missing") {
        $("#empty-title").textContent = "Semua Pengeluaran Memiliki Nota";
        $("#empty-desc").textContent = "Seluruh 18 pengeluaran kas periode Mei 2026 sudah dilengkapi kuitansi sah dan siap diaudit.";
      } else {
        $("#empty-title").textContent = "Mutasi Tidak Ditemukan";
        $("#empty-desc").textContent = "Tidak ada transaksi yang cocok dengan kata kunci atau filter aktif.";
      }
      return;
    }

    emptyCard.hidden = true;
    const groups = new Map();
    filtered.forEach(tx => {
      if (!groups.has(tx.day)) groups.set(tx.day, []);
      groups.get(tx.day).push(tx);
    });

    groups.forEach((items, dayLabel) => {
      const net = items.reduce((acc, it) => acc + (it.type === "in" ? it.amount : -it.amount), 0);
      const grp = document.createElement("div");
      grp.className = "day-group";

      const head = document.createElement("div");
      head.className = "day-group__head";
      const dateEl = document.createElement("span");
      dateEl.className = "day-group__date";
      dateEl.textContent = dayLabel;
      const netEl = document.createElement("span");
      netEl.className = `day-group__net ${net >= 0 ? "day-group__net--pos" : ""}`;
      netEl.textContent = `Net ${net >= 0 ? "+" : "-"}${formatRupiah(net)}`;
      head.append(dateEl, netEl);

      const card = document.createElement("div");
      card.className = "surface-card tx-list";
      items.forEach(tx => card.appendChild(createTxRowElement(tx, true)));

      grp.append(head, card);
      container.appendChild(grp);
    });
  }

  function parseNominalInput(val) {
    const digits = String(val).replace(/[^\d]/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  function syncNominalInputLayout() {
    const inp = $("#input-nominal");
    if (!inp) return;
    const len = Math.max(1, inp.value.length);
    inp.classList.toggle("is-compact", len >= 10 && len < 13);
    inp.classList.toggle("is-xs", len >= 13);
    inp.style.width = `${Math.min(15.5, len * 0.66 + 0.6)}em`;
  }

  function findCaretPosByDigits(formatted, digitCount) {
    if (digitCount <= 0) return 0;
    let seen = 0;
    for (let i = 0; i < formatted.length; i++) {
      if (/\d/.test(formatted[i])) {
        seen++;
        if (seen === digitCount) return i + 1;
      }
    }
    return formatted.length;
  }

  function syncFormUI() {
    const isOut = state.formType === "out";
    const seg = $(".segmented");
    seg.classList.toggle("is-out", isOut);
    $("#tab-in").classList.toggle("is-active", !isOut);
    $("#tab-in").setAttribute("aria-selected", String(!isOut));
    $("#tab-out").classList.toggle("is-active", isOut);
    $("#tab-out").setAttribute("aria-selected", String(isOut));

    $("#label-nominal").textContent = isOut ? "Nominal Pengeluaran Kas" : "Nominal Pemasukan Kas";
    const nominalInp = $("#input-nominal");
    if (document.activeElement !== nominalInp) {
      nominalInp.value = state.formNominal.toLocaleString("id-ID");
    }
    syncNominalInputLayout();
    $("#form-pos-val").textContent = state.formPos;
    const accounts = getAccountsList();
    if (state.formAccountIndex >= accounts.length) state.formAccountIndex = 0;
    $("#form-account-val").textContent = accounts[state.formAccountIndex];

    const fState = state.uploadedFile;
    $("#attach-name").textContent = fState.name;
    $("#btn-toggle-file").textContent = fState.valid ? "Pilih Nota" : "Ganti File";
    $("#attach-row").classList.toggle("is-error", !fState.valid);

    $$(".cat-chip").forEach(chip => {
      chip.classList.toggle("is-active", chip.dataset.cat === state.formCategory);
    });
  }

  function setFormError(show, message) {
    const banner = $("#form-error-banner");
    const stage = $(".nominal-stage");
    banner.hidden = !show;
    if (message) $("#form-error-text").textContent = message;
    stage.classList.toggle("is-error", show && state.formNominal <= 0);
    $("#btn-submit-tx").textContent = show ? "Perbaiki Data Isian" : "Simpan ke Buku Kas";
  }

  function openForm(type = "in") {
    state.formType = type;
    state.formNominal = type === "in" ? 1500000 : 450000;
    state.formCategory = type === "in" ? "Iuran" : "Acara";
    state.formPos = type === "in" ? "Iuran Rutin Anggota" : "Acara & Seminar";
    $("#input-uraian").value = type === "in" ? "Iuran Kas Anggota Bulan Mei" : "Sewa Sound System Seminar";
    state.uploadedFile = { name: "Nota Transfer BCA (340 KB)", valid: true };
    const fileInput = $("#input-receipt-file");
    if (fileInput) fileInput.value = "";
    setFormError(false);
    syncFormUI();
    navigateTo("form");
  }

  function openReceipt(tx) {
    state.activeReceiptTx = tx;
    const total = state.saldoBca + state.saldoTunai;
    $("#receipt-heading").textContent = tx.type === "in" ? "Bukti Kas Masuk" : "Bukti Kas Keluar";
    $("#receipt-amount").textContent = `${tx.type === "in" ? "+" : "-"}${formatRupiah(tx.amount)}`;
    $("#receipt-sub").textContent = `${tx.title} Berhasil Dicatat`;
    $("#receipt-ref").textContent = tx.id;
    $("#receipt-pos").textContent = tx.pos;
    $("#receipt-acc").textContent = tx.account;
    $("#receipt-time").textContent = tx.time;
    $("#receipt-file").textContent = tx.file;
    $("#receipt-balance").textContent = formatRupiah(total);

    const card = $("#receipt-card");
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
    navigateTo("receipt");
  }

  $("#btn-splash-enter").addEventListener("click", enterAppFromSplash);
  $("#btn-home-avatar").addEventListener("click", () => navigateTo("profile"));
  $("#btn-home-notif").addEventListener("click", () => navigateTo("report"));
  $("#btn-wallet-peek").addEventListener("click", toggleWalletExpand);
  $("#btn-qa-pos").addEventListener("click", toggleWalletExpand);
  $("#btn-toggle-saldo-home").addEventListener("click", toggleSaldoPrivacy);
  $("#btn-toggle-saldo-profile").addEventListener("click", toggleSaldoPrivacy);
  $("#btn-qa-in").addEventListener("click", () => openForm("in"));
  $("#btn-qa-out").addEventListener("click", () => openForm("out"));

  $$("[data-nav]").forEach(el => {
    el.addEventListener("click", () => navigateTo(el.dataset.nav));
  });

  // Form events
  $("#btn-form-back").addEventListener("click", () => navigateTo("home"));
  $$("[data-tx-type]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.formType = btn.dataset.txType;
      setFormError(false);
      syncFormUI();
    });
  });

  const nominalInputEl = $("#input-nominal");
  nominalInputEl.placeholder = "0";

  // Handle Backspace / Delete cleanly when cursor sits right next to a thousand dot (".")
  nominalInputEl.addEventListener("keydown", e => {
    const start = nominalInputEl.selectionStart;
    const end = nominalInputEl.selectionEnd;
    if (start === null || start !== end) return;
    const val = nominalInputEl.value;

    if (e.key === "Backspace" && start > 1 && val[start - 1] === ".") {
      e.preventDefault();
      const before = val.slice(0, start - 2);
      const after = val.slice(start);
      const digitsBefore = (before.match(/\d/g) || []).length;
      const rawDigits = (before + after).replace(/[^\d]/g, "").slice(0, 12);
      state.formNominal = rawDigits ? parseInt(rawDigits, 10) : 0;
      const formatted = rawDigits ? state.formNominal.toLocaleString("id-ID") : "";
      nominalInputEl.value = formatted;
      const nextCaret = findCaretPosByDigits(formatted, digitsBefore);
      nominalInputEl.setSelectionRange(nextCaret, nextCaret);
      syncNominalInputLayout();
      if (state.formNominal > 0 && state.uploadedFile.valid) setFormError(false);
    } else if (e.key === "Delete" && start < val.length - 1 && val[start] === ".") {
      e.preventDefault();
      const before = val.slice(0, start);
      const after = val.slice(start + 2);
      const digitsBefore = (before.match(/\d/g) || []).length;
      const rawDigits = (before + after).replace(/[^\d]/g, "").slice(0, 12);
      state.formNominal = rawDigits ? parseInt(rawDigits, 10) : 0;
      const formatted = rawDigits ? state.formNominal.toLocaleString("id-ID") : "";
      nominalInputEl.value = formatted;
      const nextCaret = findCaretPosByDigits(formatted, digitsBefore);
      nominalInputEl.setSelectionRange(nextCaret, nextCaret);
      syncNominalInputLayout();
      if (state.formNominal > 0 && state.uploadedFile.valid) setFormError(false);
    }
  });

  nominalInputEl.addEventListener("input", e => {
    const inp = e.target;
    const rawVal = inp.value;
    const caret = inp.selectionStart ?? rawVal.length;
    const digitsBeforeCaret = (rawVal.slice(0, caret).match(/\d/g) || []).length;
    const allDigits = rawVal.replace(/[^\d]/g, "").slice(0, 12);

    if (!allDigits) {
      state.formNominal = 0;
      inp.value = "";
      syncNominalInputLayout();
      return;
    }

    // Strip leading zeros cleanly while keeping digit offset accurate
    const trimmedDigits = allDigits.replace(/^0+(?=\d)/, "");
    const removedLeadingZeros = allDigits.length - trimmedDigits.length;
    const adjustedDigitsBefore = Math.max(0, digitsBeforeCaret - removedLeadingZeros);

    state.formNominal = parseInt(trimmedDigits, 10);
    const formatted = state.formNominal.toLocaleString("id-ID");
    inp.value = formatted;

    const nextCaret = findCaretPosByDigits(formatted, adjustedDigitsBefore);
    inp.setSelectionRange(nextCaret, nextCaret);
    syncNominalInputLayout();
    if (state.formNominal > 0 && state.uploadedFile.valid) setFormError(false);
  });

  nominalInputEl.addEventListener("blur", () => {
    nominalInputEl.value = state.formNominal.toLocaleString("id-ID");
    syncNominalInputLayout();
  });

  $$(".quick-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const addVal = parseInt(chip.dataset.add, 10);
      state.formNominal = Math.min(999999999999, state.formNominal + addVal);
      setFormError(false);
      nominalInputEl.value = state.formNominal.toLocaleString("id-ID");
      syncFormUI();
      chip.classList.add("is-flash");
      setTimeout(() => chip.classList.remove("is-flash"), 220);
    });
  });

  $$(".cat-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      state.formCategory = chip.dataset.cat;
      state.formPos = chip.dataset.pos;
      syncFormUI();
    });
  });

  const posBtn = $("#btn-cycle-pos");
  const posMenu = $("#pos-dropdown-menu");
  const accBtn = $("#btn-cycle-account");
  const accMenu = $("#account-dropdown-menu");

  function closeFormDropdowns() {
    posMenu.hidden = true;
    posBtn.setAttribute("aria-expanded", "false");
    accMenu.hidden = true;
    accBtn.setAttribute("aria-expanded", "false");
  }

  function renderCatChips() {
    const wrap = $(".cat-chips");
    if (!wrap) return;
    wrap.innerHTML = "";
    state.posList.forEach(item => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "cat-chip" + (item.cat === state.formCategory ? " is-active" : "");
      chip.dataset.cat = item.cat;
      chip.dataset.pos = item.pos;
      chip.textContent = item.cat;
      chip.addEventListener("click", () => {
        state.formCategory = item.cat;
        state.formPos = item.pos;
        syncFormUI();
      });
      wrap.appendChild(chip);
    });
  }

  function renderPosDropdown() {
    posMenu.innerHTML = "";
    state.posList.forEach(item => {
      const isSelected = item.cat === state.formCategory;
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "period-option" + (isSelected ? " is-selected" : "");
      opt.setAttribute("role", "option");
      opt.setAttribute("aria-selected", String(isSelected));
      opt.innerHTML = `
        <span>${item.pos}</span>
        ${isSelected ? `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ""}
      `;
      opt.addEventListener("click", () => {
        state.formCategory = item.cat;
        state.formPos = item.pos;
        syncFormUI();
        closeFormDropdowns();
      });
      posMenu.appendChild(opt);
    });

    const divider = document.createElement("div");
    divider.className = "period-menu__divider";
    posMenu.appendChild(divider);

    const addPosBtn = document.createElement("button");
    addPosBtn.type = "button";
    addPosBtn.className = "period-option period-option--add";
    addPosBtn.textContent = "+ Tambah Pos Baru";
    addPosBtn.addEventListener("click", () => {
      closeFormDropdowns();
      openPosSheet();
    });
    posMenu.appendChild(addPosBtn);
  }

  function renderAccountDropdown() {
    accMenu.innerHTML = "";
    const accounts = getAccountsList();
    accounts.forEach((acc, idx) => {
      const isSelected = idx === state.formAccountIndex;
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "period-option" + (isSelected ? " is-selected" : "");
      opt.setAttribute("role", "option");
      opt.setAttribute("aria-selected", String(isSelected));
      opt.innerHTML = `
        <span>${acc}</span>
        ${isSelected ? `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ""}
      `;
      opt.addEventListener("click", () => {
        state.formAccountIndex = idx;
        syncFormUI();
        closeFormDropdowns();
      });
      accMenu.appendChild(opt);
    });

    const divider = document.createElement("div");
    divider.className = "period-menu__divider";
    accMenu.appendChild(divider);

    const editBankOpt = document.createElement("button");
    editBankOpt.type = "button";
    editBankOpt.className = "period-option period-option--add";
    editBankOpt.textContent = "Edit Rekening Bank & QRIS";
    editBankOpt.addEventListener("click", () => {
      closeFormDropdowns();
      openBankSheet();
    });
    accMenu.appendChild(editBankOpt);
  }

  posBtn.addEventListener("click", e => {
    e.stopPropagation();
    const opening = posMenu.hidden;
    closeFormDropdowns();
    if (opening) {
      renderPosDropdown();
      posMenu.hidden = false;
      posBtn.setAttribute("aria-expanded", "true");
    }
  });

  accBtn.addEventListener("click", e => {
    e.stopPropagation();
    const opening = accMenu.hidden;
    closeFormDropdowns();
    if (opening) {
      renderAccountDropdown();
      accMenu.hidden = false;
      accBtn.setAttribute("aria-expanded", "true");
    }
  });

  document.addEventListener("click", e => {
    if (!posMenu.hidden && !$("#pos-dropdown").contains(e.target)) {
      posMenu.hidden = true;
      posBtn.setAttribute("aria-expanded", "false");
    }
    if (!accMenu.hidden && !$("#account-dropdown").contains(e.target)) {
      accMenu.hidden = true;
      accBtn.setAttribute("aria-expanded", "false");
    }
  });

  const fileInputEl = $("#input-receipt-file");
  $("#btn-toggle-file").addEventListener("click", () => {
    fileInputEl.click();
  });

  fileInputEl.addEventListener("change", e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const maxBytes = 5 * 1024 * 1024;
    const isValid = file.size <= maxBytes;
    const label = `${file.name} (${formatFileSize(file.size)})`;
    state.uploadedFile = { name: label, valid: isValid };
    syncFormUI();
    if (!isValid) {
      setFormError(true, "Ukuran lampiran foto nota melebihi batas maksimal 5 MB. Pilih ulang file.");
    } else if (state.formNominal > 0) {
      setFormError(false);
    }
  });

  $("#tx-form").addEventListener("submit", e => {
    e.preventDefault();
    const fState = state.uploadedFile;
    const uraian = $("#input-uraian").value.trim() || state.formPos;

    if (state.formNominal <= 0 || !fState.valid) {
      setFormError(true, "Isi nominal lebih dari Rp 0 dan lampirkan foto nota maksimal 5 MB.");
      return;
    }

    const accounts = getAccountsList();
    const accName = accounts[state.formAccountIndex] || accounts[0];
    const isCash = accName.includes("Tunai");
    if (state.formType === "in") {
      state.baseIn += state.formNominal;
      if (isCash) state.saldoTunai += state.formNominal;
      else state.saldoBca += state.formNominal;
    } else {
      state.baseOut += state.formNominal;
      if (isCash) state.saldoTunai = Math.max(0, state.saldoTunai - state.formNominal);
      else state.saldoBca = Math.max(0, state.saldoBca - state.formNominal);
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const activeMonth = state.reportPeriods[0] ? state.reportPeriods[0].label : "Mei 2026";
    const iconByCat = { Iuran: "users", Sponsor: "briefcase", Operasional: "truck", Acara: "mic" };
    const newTx = {
      id: `KRS-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(state.transactions.length + 37).padStart(4, "0")}`,
      day: `Hari Ini, ${now.getDate()} ${activeMonth}`,
      title: uraian,
      sub: `${state.formCategory}, ${timeStr} WIB`,
      pos: state.formPos,
      via: isCash ? "Kas Tunai" : accName.toLowerCase().includes("qris") ? "QRIS" : state.bank.name,
      account: accName,
      time: `${now.getDate()} ${activeMonth}, ${timeStr} WIB`,
      file: fState.name,
      amount: state.formNominal,
      type: state.formType,
      hasReceipt: true,
      icon: iconByCat[state.formCategory] || "users"
    };

    state.transactions.unshift(newTx);
    saveState();
    renderBalances();
    renderHomeTransactions();
    renderLedger();
    openReceipt(newTx);
  });

  // Receipt events
  $("#btn-receipt-again").addEventListener("click", () => openForm(state.formType));
  $("#btn-share-receipt").addEventListener("click", async () => {
    const tx = state.activeReceiptTx || state.transactions[0];
    if (!tx) return;
    const sign = tx.type === "in" ? "+" : "-";
    const shareText = [
      `*BUKTI ${tx.type === "in" ? "KAS MASUK" : "KAS KELUAR"} KARSA*`,
      `Nominal: ${sign}${formatRupiah(tx.amount)}`,
      `Uraian: ${tx.title}`,
      `Pos: ${tx.pos}`,
      `Akun: ${tx.account}`,
      `Waktu: ${tx.time}`,
      `Kode: ${tx.id}`,
      `Saldo Akhir: ${formatRupiah(state.saldoBca + state.saldoTunai)}`
    ].join("\n");

    if (navigator.share) {
      try {
        await navigator.share({ title: `Bukti Transaksi ${tx.id}`, text: shareText });
        return;
      } catch {
        // User cancelled or share unavailable, fallback to WhatsApp
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
    showToast("Bukti transaksi dibuka di WhatsApp");
  });

  // Ledger events
  $("#btn-ledger-add").addEventListener("click", () => openForm("in"));
  $("#btn-ledger-search").addEventListener("click", () => {
    const drawer = $("#ledger-search-drawer");
    const opening = drawer.hidden;
    drawer.hidden = !opening;
    $("#btn-ledger-search").setAttribute("aria-expanded", String(opening));
    if (opening) $("#input-ledger-search").focus();
    else {
      state.searchQuery = "";
      $("#input-ledger-search").value = "";
      renderLedger();
    }
  });

  $("#input-ledger-search").addEventListener("input", e => {
    state.searchQuery = e.target.value;
    renderLedger();
  });

  $$(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      state.ledgerFilter = pill.dataset.filter;
      $$(".filter-pill").forEach(p => {
        const act = p === pill;
        p.classList.toggle("is-active", act);
        p.setAttribute("aria-selected", String(act));
      });
      renderLedger();
    });
  });

  $("#btn-reset-filter").addEventListener("click", () => {
    state.ledgerFilter = "all";
    state.searchQuery = "";
    $("#input-ledger-search").value = "";
    $$(".filter-pill").forEach(p => {
      const act = p.dataset.filter === "all";
      p.classList.toggle("is-active", act);
      p.setAttribute("aria-selected", String(act));
    });
    renderLedger();
  });

  // Report events (Interactive Month Dropdown + Unduh LPJ Feature)
  const periodBtn = $("#btn-toggle-period");
  const periodMenu = $("#period-dropdown-menu");
  const lpjOverlay = $("#lpj-sheet-overlay");

  function closePeriodMenu() {
    periodMenu.hidden = true;
    periodBtn.setAttribute("aria-expanded", "false");
  }

  function renderPeriodDropdown() {
    periodMenu.innerHTML = "";
    state.reportPeriods.forEach((p, idx) => {
      const isSelected = idx === state.reportPeriodIndex;
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "period-option" + (isSelected ? " is-selected" : "");
      opt.setAttribute("role", "option");
      opt.setAttribute("aria-selected", String(isSelected));
      opt.innerHTML = `
        <span>${p.label}</span>
        <span class="period-option__meta">
          <span>${p.surplus}</span>
          ${isSelected ? `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ""}
        </span>
      `;
      opt.addEventListener("click", () => {
        applyReportPeriod(idx);
        saveState();
        closePeriodMenu();
      });
      periodMenu.appendChild(opt);
    });

    const divider = document.createElement("div");
    divider.className = "period-menu__divider";
    periodMenu.appendChild(divider);

    const addMonthBtn = document.createElement("button");
    addMonthBtn.type = "button";
    addMonthBtn.className = "period-option period-option--add";
    addMonthBtn.textContent = "+ Buka Bulan Berikutnya";
    addMonthBtn.addEventListener("click", () => {
      addNextReportMonth();
      closePeriodMenu();
    });
    periodMenu.appendChild(addMonthBtn);
  }

  function addNextReportMonth() {
    const latest = state.reportPeriods[0];
    const parts = latest.label.split(" ");
    const mIdx = MONTHS_ID.indexOf(parts[0]);
    const yr = parseInt(parts[1], 10) || 2026;
    const nextMIdx = mIdx >= 0 ? (mIdx + 1) % 12 : 0;
    const nextYr = mIdx === 11 ? yr + 1 : yr;
    const nextLabel = `${MONTHS_ID[nextMIdx]} ${nextYr}`;
    const nextSlug = `${MONTHS_ID[nextMIdx]}_${nextYr}`;
    const carryBalance = latest.endTxt;

    const newMonth = {
      label: nextLabel,
      slug: nextSlug,
      surplus: "+0,0 jt",
      inTxt: "Rp 0,00 jt",
      outTxt: "Rp 0,00 jt",
      startTxt: carryBalance,
      endTxt: carryBalance,
      outTotalFmt: "Rp 0",
      peakWeek: 0,
      weeks: [
        { val: "Rp 0", h: 10 },
        { val: "0", h: 10 },
        { val: "0", h: 10 },
        { val: "0", h: 10 }
      ],
      insights: [
        `Periode ${nextLabel} baru dibuka dengan saldo awal ${carryBalance}`,
        `Belum ada catatan pemasukan Minggu 2 ${nextLabel}`,
        `Belum ada catatan pemasukan Minggu 3 ${nextLabel}`,
        `Belum ada catatan pemasukan Minggu 4 ${nextLabel}`
      ],
      categories: [
        { pct: "0%", cat: "Acara & Seminar (0)", amt: "Rp 0" },
        { pct: "0%", cat: "Operasional (0)", amt: "Rp 0" },
        { pct: "0%", cat: "Konsumsi Rapat (0)", amt: "Rp 0" },
        { pct: "0%", cat: "Logistik (0 nota)", amt: "Rp 0" }
      ]
    };

    state.reportPeriods.unshift(newMonth);
    applyReportPeriod(0);
    saveState();
    showToast(`Periode ${nextLabel} dibuka`);
  }

  function applyReportPeriod(idx) {
    state.reportPeriodIndex = idx;
    const p = state.reportPeriods[idx];
    $("#report-period-label").textContent = p.label;
    $("#rep-surplus").textContent = p.surplus;
    $("#rep-in").textContent = p.inTxt;
    $("#rep-out").textContent = p.outTxt;
    $("#rep-start").textContent = p.startTxt;
    $("#rep-end").textContent = p.endTxt;
    $("#chart-insight").textContent = p.insights[p.peakWeek];
    $("#bento-heading").textContent = `Alokasi Pengeluaran (${p.outTotalFmt})`;

    // Update weekly bar chart values, heights, and peak highlight
    const barCols = $$(".bar-col");
    barCols.forEach((col, wIdx) => {
      const w = p.weeks[wIdx];
      $(".bar-col__val", col).textContent = w.val;
      $(".bar-col__bar", col).style.setProperty("--bar-h", `${w.h}px`);
      col.classList.toggle("is-peak", wIdx === p.peakWeek);
    });

    // Update 2x2 category bento cards
    const bentoCards = $$(".bento-card");
    bentoCards.forEach((card, cIdx) => {
      const c = p.categories[cIdx];
      if (!c) return;
      $(".bento-card__pct", card).textContent = c.pct;
      $(".bento-card__cat", card).textContent = c.cat;
      $(".bento-card__amt", card).textContent = c.amt;
    });

    renderPeriodDropdown();
  }

  periodBtn.addEventListener("click", e => {
    e.stopPropagation();
    const isOpen = !periodMenu.hidden;
    if (isOpen) {
      closePeriodMenu();
    } else {
      renderPeriodDropdown();
      periodMenu.hidden = false;
      periodBtn.setAttribute("aria-expanded", "true");
    }
  });

  document.addEventListener("click", e => {
    if (!periodMenu.hidden && !$("#period-dropdown").contains(e.target)) {
      closePeriodMenu();
    }
  });

  $$(".bar-col").forEach(col => {
    col.addEventListener("click", () => {
      const idx = parseInt(col.dataset.week, 10);
      $$(".bar-col").forEach(c => c.classList.toggle("is-peak", c === col));
      const p = state.reportPeriods[state.reportPeriodIndex];
      $("#chart-insight").textContent = p.insights[idx];
    });
  });

  function openLpjSheet() {
    closePeriodMenu();
    const p = state.reportPeriods[state.reportPeriodIndex];
    $("#lpj-sheet-period").textContent = `Periode ${p.label} | HIMA Informatika`;
    $("#lpj-preview-filename").textContent = `LPJ_KARSA_${p.slug}.pdf`;
    $("#lpj-prev-in").textContent = p.inTxt;
    $("#lpj-prev-out").textContent = p.outTxt;
    $("#lpj-prev-end").textContent = p.endTxt;
    lpjOverlay.hidden = false;
  }

  function closeLpjSheet() {
    lpjOverlay.hidden = true;
  }

  function buildLpjPrintHtml(p) {
    const incSummary = $("#lpj-inc-summary").checked;
    const incLedger = $("#lpj-inc-ledger").checked;
    const incSign = $("#lpj-inc-sign").checked;
    const periodePengurus = state.periodes[state.periodeIndex];

    const summaryHtml = incSummary ? `
      <div class="sec">
        <h2>1. Ringkasan Arus Kas &amp; Alokasi Pengeluaran</h2>
        <div class="kpi-grid">
          <div class="kpi"><span>Saldo Awal</span><strong>${p.startTxt}</strong></div>
          <div class="kpi"><span>Total Kas Masuk</span><strong class="brand">${p.inTxt}</strong></div>
          <div class="kpi"><span>Total Kas Keluar</span><strong>${p.outTxt}</strong></div>
          <div class="kpi"><span>Saldo Akhir</span><strong class="brand">${p.endTxt}</strong></div>
        </div>
        <table>
          <thead><tr><th>Pos Pengeluaran</th><th>Persentase</th><th class="num">Total Nominal</th></tr></thead>
          <tbody>
            ${p.categories.map(c => `<tr><td>${c.cat}</td><td>${c.pct}</td><td class="num">${c.amt}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>` : "";

    const ledgerHtml = incLedger ? `
      <div class="sec">
        <h2>${incSummary ? "2" : "1"}. Rincian Mutasi Buku Kas (${p.label})</h2>
        <table>
          <thead><tr><th>Kode</th><th>Waktu</th><th>Uraian &amp; Pos</th><th>Akun</th><th class="num">Nominal</th></tr></thead>
          <tbody>
            ${state.transactions.map(tx => `
              <tr>
                <td>${tx.id}</td>
                <td>${tx.time}</td>
                <td><strong>${tx.title}</strong><br><small>${tx.pos}</small></td>
                <td>${tx.via}</td>
                <td class="num ${tx.type === "in" ? "brand" : ""}">${tx.type === "in" ? "+" : "-"}${formatRupiah(tx.amount)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>` : "";

    const signHtml = incSign ? `
      <div class="sign-grid">
        <div class="sign-box">
          <p>Mengetahui,<br>Ketua Umum HIMA Informatika</p>
          <div class="sign-space"></div>
          <strong>Raka Pratama, S.Kom</strong>
          <span>Periode ${periodePengurus}</span>
        </div>
        <div class="sign-box">
          <p>Disusun oleh,<br>Bendahara Umum</p>
          <div class="sign-space"></div>
          <strong>Gabriella Abigail, S.Kom</strong>
          <span>NIM / Pengurus Aktif</span>
        </div>
      </div>` : "";

    return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>LPJ Kas KARSA - ${p.label}</title>
  <style>
    body { font-family: "Plus Jakarta Sans", -apple-system, Segoe UI, sans-serif; color: #0B1C30; margin: 32px; line-height: 1.45; }
    .kop { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #0037B0; padding-bottom: 14px; margin-bottom: 22px; }
    .kop h1 { font-size: 20px; color: #0037B0; margin: 0 0 4px; }
    .kop p { margin: 0; font-size: 12px; color: #505F76; }
    .meta { text-align: right; font-size: 12px; color: #38485E; }
    h2 { font-size: 14px; color: #0037B0; margin: 0 0 10px; }
    .sec { margin-bottom: 22px; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
    .kpi { border: 1px solid #C8DEFB; background: #EBF1FF; border-radius: 10px; padding: 10px 12px; }
    .kpi span { display: block; font-size: 11px; color: #505F76; }
    .kpi strong { font-size: 15px; color: #0B1C30; }
    .brand { color: #0037B0 !important; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { border: 1px solid #D9E4F5; padding: 8px 10px; text-align: left; vertical-align: top; }
    th { background: #EBF1FF; color: #0037B0; font-weight: 700; }
    .num { text-align: right; font-weight: 700; white-space: nowrap; }
    small { color: #505F76; font-size: 11px; }
    .sign-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-top: 34px; text-align: center; font-size: 12px; }
    .sign-space { height: 58px; }
    .sign-box span { display: block; color: #505F76; font-size: 11px; margin-top: 2px; }
    @media print { body { margin: 16px; } }
  </style>
</head>
<body>
  <div class="kop">
    <div>
      <h1>LAPORAN PERTANGGUNGJAWABAN KAS</h1>
      <p>KARSA | HIMA Informatika | Periode Kepengurusan ${periodePengurus}</p>
    </div>
    <div class="meta">
      <strong>Periode: ${p.label}</strong><br>
      Surplus: ${p.surplus}
    </div>
  </div>
  ${summaryHtml}
  ${ledgerHtml}
  ${signHtml}
</body>
</html>`;
  }

  function exportLpjPdf() {
    const p = state.reportPeriods[state.reportPeriodIndex];
    const html = buildLpjPrintHtml(p);
    const win = window.open("", "_blank", "width=840,height=920");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 250);
      closeLpjSheet();
      showToast(`LPJ ${p.label} siap disimpan ke PDF`);
    } else {
      const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `LPJ_KARSA_${p.slug}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      closeLpjSheet();
      showToast(`LPJ ${p.label} diunduh (HTML siap cetak)`);
    }
  }

  function exportLpjCsv() {
    const p = state.reportPeriods[state.reportPeriodIndex];
    const rows = [
      ["ID Transaksi", "Tanggal", "Uraian", "Pos Anggaran", "Jenis", "Akun", "Nominal (Rp)", "Lampiran"]
    ];
    state.transactions.forEach(tx => {
      rows.push([
        tx.id,
        tx.time,
        tx.title,
        tx.pos,
        tx.type === "in" ? "Pemasukan" : "Pengeluaran",
        tx.account,
        tx.type === "in" ? String(tx.amount) : String(-tx.amount),
        tx.file
      ]);
    });
    const csvContent = "\uFEFF" + rows
      .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `LPJ_KARSA_${p.slug}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    closeLpjSheet();
    showToast(`Rekap LPJ ${p.label} (.CSV) diunduh`);
  }

  $("#btn-qa-lpj").addEventListener("click", () => {
    navigateTo("report");
    openLpjSheet();
  });
  $("#btn-download-lpj").addEventListener("click", openLpjSheet);
  $("#btn-close-lpj-sheet").addEventListener("click", closeLpjSheet);
  $("#lpj-sheet-backdrop").addEventListener("click", closeLpjSheet);
  $("#btn-lpj-print-pdf").addEventListener("click", exportLpjPdf);
  $("#btn-lpj-download-csv").addEventListener("click", exportLpjCsv);
  $("#btn-send-wa").addEventListener("click", () => {
    const p = state.reportPeriods[state.reportPeriodIndex];
    const periodePengurus = state.periodes[state.periodeIndex];
    const waText = [
      `*RINGKASAN LPJ KAS KARSA (${p.label})*`,
      `HIMA Informatika | Periode ${periodePengurus}`,
      "",
      `Saldo Awal: ${p.startTxt}`,
      `Kas Masuk: ${p.inTxt}`,
      `Kas Keluar: ${p.outTxt}`,
      `Surplus: ${p.surplus}`,
      `*Saldo Akhir: ${p.endTxt}*`,
      "",
      "*Alokasi Pengeluaran:*",
      ...p.categories.map(c => `- ${c.cat}: ${c.amt} (${c.pct})`),
      "",
      "Disusun oleh Bendahara Umum (Gabriella Abigail, S.Kom)"
    ].join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(waText).catch(() => {});
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, "_blank", "noopener");
    showToast(`Ringkasan LPJ ${p.label} dibuka di WhatsApp`);
  });

  // Profile & Kelola Periode Kepengurusan events
  const periodeOverlay = $("#periode-sheet-overlay");

  function getSuggestedNextPeriode() {
    const latest = state.periodes[0] || "2026/2027";
    const match = latest.match(/(\d{4})\/(\d{4})/);
    if (match) {
      const y1 = parseInt(match[1], 10) + 1;
      const y2 = parseInt(match[2], 10) + 1;
      return `${y1}/${y2}`;
    }
    return "2027/2028";
  }

  function renderPeriodeList() {
    const list = $("#periode-list");
    list.innerHTML = "";
    state.periodes.forEach((pLabel, idx) => {
      const isAct = idx === state.periodeIndex;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "periode-item" + (isAct ? " is-active" : "");
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(isAct));
      btn.innerHTML = `
        <span>Kepengurusan ${pLabel}</span>
        <span class="periode-item__badge">${isAct ? "Aktif" : "Arsip"}</span>
      `;
      btn.addEventListener("click", () => {
        state.periodeIndex = idx;
        $("#profile-periode-val").textContent = pLabel;
        saveState();
        renderPeriodeList();
        closePeriodeSheet();
      });
      list.appendChild(btn);
    });
    $("#input-new-periode").value = getSuggestedNextPeriode();
  }

  function openPeriodeSheet() {
    renderPeriodeList();
    periodeOverlay.hidden = false;
  }

  function closePeriodeSheet() {
    periodeOverlay.hidden = true;
  }

  // Bank & QRIS Edit Sheet
  const bankSheetOverlay = $("#bank-sheet-overlay");
  let draftQrisEnabled = state.bank.qrisEnabled;

  function syncBankPresetChips(currentName) {
    $$(".bank-preset-chip").forEach(chip => {
      chip.classList.toggle("is-active", chip.dataset.bankPreset.toLowerCase() === currentName.trim().toLowerCase());
    });
  }

  function syncQrisSwitchUI() {
    const sw = $("#btn-qris-switch");
    sw.classList.toggle("is-on", draftQrisEnabled);
    sw.setAttribute("aria-checked", String(draftQrisEnabled));
    $("#input-qris-name").disabled = !draftQrisEnabled;
  }

  function openBankSheet() {
    draftQrisEnabled = state.bank.qrisEnabled;
    $("#input-bank-name").value = state.bank.name;
    $("#input-bank-num").value = state.bank.number;
    $("#input-bank-holder").value = state.bank.holder;
    $("#input-qris-name").value = state.bank.qrisName;
    syncBankPresetChips(state.bank.name);
    syncQrisSwitchUI();
    bankSheetOverlay.hidden = false;
  }

  function closeBankSheet() {
    bankSheetOverlay.hidden = true;
  }

  $("#btn-edit-bank").addEventListener("click", openBankSheet);
  $("#btn-close-bank-sheet").addEventListener("click", closeBankSheet);
  $("#bank-sheet-backdrop").addEventListener("click", closeBankSheet);

  $$(".bank-preset-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const preset = chip.dataset.bankPreset;
      $("#input-bank-name").value = preset;
      syncBankPresetChips(preset);
    });
  });

  $("#input-bank-name").addEventListener("input", e => {
    syncBankPresetChips(e.target.value);
  });

  $("#btn-qris-switch").addEventListener("click", () => {
    draftQrisEnabled = !draftQrisEnabled;
    syncQrisSwitchUI();
  });

  $("#form-edit-bank").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#input-bank-name").value.trim() || "BCA";
    const number = $("#input-bank-num").value.trim() || "8821";
    const holder = $("#input-bank-holder").value.trim() || "HIMA Informatika";
    const qrisName = $("#input-qris-name").value.trim() || "QRIS Himpunan";

    state.bank = {
      name,
      number,
      holder,
      qrisEnabled: draftQrisEnabled,
      qrisName
    };

    saveState();
    renderBalances();
    syncFormUI();
    closeBankSheet();
    showToast(`Rekening ${name} (${number}) diperbarui`);
  });

  // Pos Anggaran Management Sheet
  const posSheetOverlay = $("#pos-sheet-overlay");

  function renderPosManageList() {
    const list = $("#pos-manage-list");
    list.innerHTML = "";
    state.posList.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "pos-manage-item";
      row.innerHTML = `
        <div class="pos-manage-item__info">
          <span class="pos-manage-item__name">${item.pos}</span>
          <span class="pos-manage-item__cat">Label chip: ${item.cat}</span>
        </div>
        ${item.locked ? `<span class="periode-item__badge">Bawaan</span>` : `<button type="button" class="pos-manage-item__del" data-del-pos="${idx}">Hapus</button>`}
      `;
      const delBtn = $("[data-del-pos]", row);
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          const removed = state.posList.splice(idx, 1)[0];
          if (state.formPos === removed.pos && state.posList[0]) {
            state.formCategory = state.posList[0].cat;
            state.formPos = state.posList[0].pos;
          }
          saveState();
          renderCatChips();
          syncFormUI();
          renderPosManageList();
        });
      }
      list.appendChild(row);
    });
  }

  function openPosSheet() {
    renderPosManageList();
    $("#input-new-pos-name").value = "";
    $("#input-new-pos-cat").value = "";
    posSheetOverlay.hidden = false;
  }

  function closePosSheet() {
    posSheetOverlay.hidden = true;
  }

  $("#btn-add-pos").addEventListener("click", openPosSheet);
  $("#btn-close-pos-sheet").addEventListener("click", closePosSheet);
  $("#pos-sheet-backdrop").addEventListener("click", closePosSheet);

  $("#form-new-pos").addEventListener("submit", e => {
    e.preventDefault();
    const posName = $("#input-new-pos-name").value.trim();
    if (!posName) return;
    let catLabel = $("#input-new-pos-cat").value.trim();
    if (!catLabel) {
      catLabel = posName.split(/\s+/)[0].slice(0, 12);
    }
    state.posList.push({ cat: catLabel, pos: posName, locked: false });
    state.formCategory = catLabel;
    state.formPos = posName;
    saveState();
    renderCatChips();
    syncFormUI();
    closePosSheet();
    showToast(`Pos "${posName}" ditambahkan`);
  });
  $("#btn-notif-switch").addEventListener("click", () => {
    state.notifEnabled = !state.notifEnabled;
    const sw = $("#btn-notif-switch");
    sw.classList.toggle("is-on", state.notifEnabled);
    sw.setAttribute("aria-checked", String(state.notifEnabled));
    saveState();
  });

  $("#btn-cycle-periode").addEventListener("click", openPeriodeSheet);
  $("#btn-close-periode-sheet").addEventListener("click", closePeriodeSheet);
  $("#periode-sheet-backdrop").addEventListener("click", closePeriodeSheet);

  $("#form-new-periode").addEventListener("submit", e => {
    e.preventDefault();
    const val = $("#input-new-periode").value.trim();
    if (!val) return;
    if (!state.periodes.includes(val)) {
      state.periodes.unshift(val);
    }
    state.periodeIndex = state.periodes.indexOf(val);
    const carryOver = $("#chk-carry-over").checked;
    if (!carryOver) {
      state.saldoBca = 0;
      state.saldoTunai = 0;
      state.baseIn = 0;
      state.baseOut = 0;
      renderBalances();
    }
    $("#profile-periode-val").textContent = val;
    saveState();
    closePeriodeSheet();
    showToast(`Periode ${val} dibuka${carryOver ? " (saldo diteruskan)" : ""}`);
  });

  $("#btn-reset-demo").addEventListener("click", () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    window.location.reload();
  });

  $("#btn-logout").addEventListener("click", () => {
    runSplashSequence();
  });

  // Keyboard Escape support (R-32)
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!bankSheetOverlay.hidden) {
      closeBankSheet();
      return;
    }
    if (!posSheetOverlay.hidden) {
      closePosSheet();
      return;
    }
    if (!periodeOverlay.hidden) {
      closePeriodeSheet();
      return;
    }
    if (!lpjOverlay.hidden) {
      closeLpjSheet();
      return;
    }
    if (!periodMenu.hidden) {
      closePeriodMenu();
      return;
    }
    if (!posMenu.hidden || !accMenu.hidden) {
      closeFormDropdowns();
      return;
    }
    const drawer = $("#ledger-search-drawer");
    if (!drawer.hidden) {
      drawer.hidden = true;
      $("#btn-ledger-search").setAttribute("aria-expanded", "false");
      state.searchQuery = "";
      $("#input-ledger-search").value = "";
      renderLedger();
    } else if (state.currentScreen === "form") {
      navigateTo("home");
    }
  });

  // Initial boot
  loadPersistedState();
  $("#profile-periode-val").textContent = state.periodes[state.periodeIndex];
  const notifSw = $("#btn-notif-switch");
  notifSw.classList.toggle("is-on", state.notifEnabled);
  notifSw.setAttribute("aria-checked", String(state.notifEnabled));
  renderBalances();
  renderHomeTransactions();
  renderLedger();
  renderCatChips();
  applyReportPeriod(state.reportPeriodIndex);
  syncFormUI();
  runSplashSequence();
})();
