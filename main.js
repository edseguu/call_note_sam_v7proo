function generateAndCopy(){
  buildSummary();
  navigator.clipboard.writeText(summary.value);
  alert("Summary copied 💜");
}
/* ---------- AGENT MODAL ---------- */
// ADDRESS
document.querySelectorAll('input[name="addressChange"]').forEach(r =>
  r.addEventListener("change", () => {
    addressFields.style.display = r.value === "change" ? "block" : "none";
  })
);

// EMAIL
document.querySelectorAll('input[name="emailChange"]').forEach(r =>
  r.addEventListener("change", () => {
    emailFields.style.display = r.value === "change" ? "block" : "none";
  })
);

// PHONE
document.querySelectorAll('input[name="phoneChange"]').forEach(r =>
  r.addEventListener("change", () => {
    phoneFields.style.display = r.value === "change" ? "block" : "none";
  })
  
);
/* ACCOUNT MAINTENANCE TOGGLE */

const accountChanges = document.getElementById("accountChanges");

document.querySelectorAll('input[name="infoStatus"]').forEach(r =>
  r.addEventListener("change", () => {
    accountChanges.style.display = r.value === "change" ? "block" : "none";
  })
);
const isThirdParty = document.getElementById("isThirdParty");
const thirdPartySection = document.getElementById("thirdPartySection");
const authorizationDetails = document.getElementById("authorizationDetails");
const notesDate = document.getElementById("notesDate");

isThirdParty.addEventListener("change", () => {
  thirdPartySection.style.display = isThirdParty.checked ? "block" : "none";
});

document.querySelectorAll('input[name="authorized"]').forEach(r =>
  r.addEventListener("change", () => {
    authorizationDetails.style.display = r.value === "yes" ? "block" : "none";
  })
);
document.querySelectorAll('input[name="canRefinance"]').forEach(r =>
  r.addEventListener("change", () => {
    refinanceOptions.style.display = r.value === "yes" ? "block" : "none";
  })
);
document.querySelectorAll('input[name="docType"]').forEach(r =>
  r.addEventListener("change", () => {
    notesDate.style.display = r.value === "notes" ? "block" : "none";
  })
);
function saveAgentInfo() {
  const name = modalAgentName.value.trim();
  const email = modalAgentEmail.value.trim();

  if (!name || !email) return alert("Please enter name and email");

  localStorage.setItem("agentName", name);
  localStorage.setItem("agentEmail", email);
  agentModal.style.display = "none";
}

window.addEventListener("load", () => {
  if (!localStorage.getItem("agentName")) {
    agentModal.style.display = "flex";
  }
});

/* ---------- PAYMENT TOGGLES ---------- */
const authorizedPayer = document.getElementById("authorizedPayer");

document.querySelectorAll('input[name="paymentOwner"]').forEach(r =>
  r.addEventListener("change", () => {
    authorizedPayer.style.display = r.value === "no" ? "block" : "none";
  })
);
document.querySelectorAll('input[name="paymentMethod"]').forEach(r => {
  r.addEventListener("change", () => {
    dcDetails.style.display = r.value === "dc" ? "block" : "none";
    achDetails.style.display = r.value === "ach" ? "block" : "none";
  });
});

/* ---------- RACH ---------- */

function generateRACH() {
  const email = localStorage.getItem("agentEmail");
  if (!email) return alert("Missing agent info");

  const now = new Date();
  const date = now.toLocaleDateString("en-US");
  const time = now.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"});

  const text = `RACH deactivated per customer request // on ${date} at ${time} by agent ${email}`;

  notes.value += (notes.value ? "\n" : "") + text;
  
}

/* ---------- SUMMARY ---------- */

function formatDate(dateString) {
  if (!dateString) return "";

  const parts = dateString.split("-"); // yyyy-mm-dd
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];

  return month + "/" + day + "/" + year;
}
function togglePTP() {
  const box = document.getElementById("ptpBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
}

function buildSummary() {
  summary.value = "";

  if (customerName.value) summary.value += "Customer: " + customerName.value + "/";
  if (miniMiranda.checked) summary.value += "Mini Miranda provided/";
 /* ---------- ACCOUNT MAINTENANCE ---------- */
const infoStatus = document.querySelector('input[name="infoStatus"]:checked');

if (infoStatus?.value === "same") {
  summary.value += "All the information remains the same: address, phone and email./";
}
  const addressChange = document.querySelector('input[name="addressChange"]:checked');
  if (addressChange) {
    if (addressChange.value === "same") {
      summary.value += "Address verified – no changes./";
    }
    if (addressChange.value === "change" && oldAddress.value && newAddress.value) {
      summary.value += `Address updated from "${oldAddress.value}" to "${newAddress.value}"/`;
    }
  }

  const emailChange = document.querySelector('input[name="emailChange"]:checked');
  if (emailChange) {
    if (emailChange.value === "same") {
      summary.value += "Email verified – no changes./";
    }
    if (emailChange.value === "change" && oldEmail.value && newEmail.value) {
      summary.value += `Email updated from "${oldEmail.value}" to "${newEmail.value}"/`;
    }
  }

  const phoneChange = document.querySelector('input[name="phoneChange"]:checked');
  if (phoneChange) {
    if (phoneChange.value === "same") {
      summary.value += "Phone verified – no changes./";
    }
    if (phoneChange.value === "change" && oldPhone.value && newPhone.value) {
      summary.value += `Phone updated from "${oldPhone.value}" to "${newPhone.value}"/`;
    }
  }
  /* ---------- PAYMENT ---------- */
  const pm = document.querySelector('input[name="paymentMethod"]:checked');
  if (pm) {

    if (pm.value === "dc" && dcLast4.value && dcAmount.value) {
      summary.value += `Member made a payment with a DC ***${dcLast4.value} for the amount of $${dcAmount.value}/`;

      if (dcIVR.checked) {
        summary.value += `IVR: Transfer to IVR to add a new DC for $${dcAmount.value}/`;
      }

      if (dcSecure.checked) {
        summary.value += `Secure Agent: Transfer with a secure agent to add a new DC for $${dcAmount.value}/`;
      }
    }

    if (pm.value === "ach" && achLast4.value && achAmount.value) {
      summary.value += `Member made a payment with an ACH ***${achLast4.value} for the amount of $${achAmount.value}/`;
    }
    if (achTimeframe.checked) {
  summary.value += "Advised member ACH may take 3–5 business days to process./";
}
 /* ---------- CONFIRMATION ---------- */
  const confirmation = document.getElementById("confirmationInput")?.value;
  if (confirmation) {
    summary.value += `Confirmation number: ${confirmation}/`;
  }
    const paymentOwner = document.querySelector('input[name="paymentOwner"]:checked');
    if (paymentOwner?.value === "no" && payerName.value) {
      summary.value += `Authorized by: ${payerName.value}/`;
    }
  }

  /* ---------- PTP ---------- */
  const ptpChecked = document.getElementById("ptpToggle")?.checked;
  const ptpAmount = document.getElementById("ptpAmount")?.value;
  const rachResume = document.getElementById("rachResume")?.checked;

  if (ptpChecked && ptpDate.value) {
    summary.value += `Promise to pay $${ptpAmount || "0"} on ${formatDate(ptpDate.value)}/`;

    if (rachResume) {
      summary.value += "Advised member that RACH will resume once the account is brought current./";
    }
  }

  if (paymentDate.value) summary.value += "Future Payment date " + formatDate(paymentDate.value) + "/";
  if (feeDueDate.value) summary.value += "Fee due date " + formatDate(feeDueDate.value) + "/";
  if (balance.value) summary.value += "Balance $" + balance.value + "/";


  /* ---------- RACH STATUS (🔥 FIXED HERE) ---------- */
  const rachDeclined = document.getElementById("rachDeclined")?.checked;
  const rachUnavailable = document.getElementById("rachUnavailable")?.checked;

  if (rachDeclined) {
    summary.value += "RACH was offered; member declined enrollment./";
  }

  if (rachUnavailable) {
    summary.value += "RACH enrollment not available due to upcoming due date./";
  }

  /* ---------- THIRD PARTY ---------- */
  if (isThirdParty.checked) {
    summary.value += "Third Party: " + thirdPartyName.value + "/";

    const auth = document.querySelector('input[name="authorized"]:checked');
    if (auth?.value === "yes") {
      const doc = document.querySelector('input[name="docType"]:checked');
      if (doc?.value === "notes") {
        summary.value += "Authorized – documented in notes on " + formatDate(authDate.value) + "/";
      } else {
        summary.value += "Authorized – documented in documents/";
      }
    } else {
      summary.value += "Not authorized/";
    }
  }

  /* ---------- REFINANCE ---------- */
  const canRef = document.querySelector('input[name="canRefinance"]:checked');
  if (canRef) {
    if (canRef.value === "no") {
      summary.value += "Member wants to refinance, but the offer is not available at the moment./";
    }
    if (canRef.value === "yes") {
      const action = document.querySelector('input[name="refinanceAction"]:checked');
      if (action?.value === "pas") summary.value += "Member qualifies for refinance. Transferred to PAS./";
      if (action?.value === "noApply") summary.value += "Member qualifies for refinance but does not want to apply./";
    }
  }

 

 
  /* ---------- NOTES ---------- */
  if (notes.value) summary.value += "Notes: " + notes.value + "/";
}
/* ---------- COPY ---------- */

function copySummary() {
  navigator.clipboard.writeText(summary.value);
  alert("Copied 💖");
}



function toggleConfirmation() {
  const box = document.getElementById("confirmationBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
}

function updateConfirmation() {
  buildSummary();
}
/* ---------- RESET ---------- */
function resetForm() {

  document.querySelectorAll("input").forEach(i=>{
    if(i.type==="radio"||i.type==="checkbox"){
      i.checked=false;
    }else{
      i.value="";
    }
  });

  document.querySelectorAll("textarea").forEach(t=>t.value="");

  document.querySelectorAll("input[type='date']").forEach(d=>d.value="");

  // esconder secciones
  dcDetails.style.display="none";
  achDetails.style.display="none";
  ptpBox.style.display="none";
  thirdPartySection.style.display="none";
  authorizationDetails.style.display="none";
  accountChanges.style.display="none";
  authorizedPayer.style.display="none";
  refinanceOptions.style.display="none";
  confirmationBox.style.display="none";

  summary.value="";
}