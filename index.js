// Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js"
import { 
    getDatabase,
    ref, 
    push,
    onValue,
    remove  
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js"

// Firebase configuration
const firebaseConfig = {
    databaseURL: "https://website-tracker-386dc-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

// Initialize Firebase app and database reference
const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
const websitesRef = ref(database, "Websites")

// HTML element references
const saveButton = document.getElementById("save-btn")
const urlInput = document.getElementById("input-el")
const websitesList = document.getElementById("ul-el")      
const clearButton = document.getElementById("delete-btn")
const duplicateLabel = document.getElementById("alert-label")

// Event listeners
saveButton.addEventListener("click", saveWebsite)
clearButton.addEventListener("dblclick", clearWebsites)

//Global Varibles
let currentWebsites = []

// Saves the entered URL to Firebase
function saveWebsite() {
    const url = urlInput.value.trim()   
    if (url === "") return
    // Prevent duplicates
    if (currentWebsites.includes(url)) {
      duplicateLabel.hidden = false
      //Hide alert after 2 seconds
      setTimeout(() => {
          duplicateLabel.hidden = true
      }, 2000)   
      return;
    } 

    push(websitesRef, url)
    urlInput.value = ""
}
 
// Renders the list of websites to the UI
function renderWebsites(websites) { 
    let html = ""
    for (const website of websites) {
        html += `<li><a href="${website}" target="_blank">${website}</a></li>`
    } 
    websitesList.innerHTML = html // Update
}

// Runs whenever the Firebase database changes and syncs UI with data
function handleDatabaseUpdate(snapshot) {
    currentWebsites =  Object.values(snapshot.val()) || [] // Get current websites (Snapshot.val returns values from firebase snapshot) or empty array 
    renderWebsites(currentWebsites)
}

// Removes all websites from Firebase
function clearWebsites() {
    remove(websitesRef) //Firebase imported method, removes all data at the reference
    renderWebsites([]) // Clear UI, faster than waiting for onValue to trigger
}

// Listen for database changes
onValue(websitesRef, handleDatabaseUpdate)
