/* Catalog configuration. Add only verified official URLs to an app's links array.
   The copy describes intended product workflows; review before publishing. */
window.AKAORA_APPS = [
 {
  id:'inventory',slug:'inventory',name:'Akaora Inventory',category:'business',accent:'#0879f8',tint:'#dceeff',
  description:'Inventory, billing, stock, POS and business insights.',headline:'Your business, beautifully organized.',
  details:'Akaora Inventory brings billing, stock management and point-of-sale operations into one business workspace. Keep track of everyday sales, organize products and get a clearer view of restaurant and retail activity.',
  features:[['inventory','Stock management','Organize products, track stock levels and review low-stock or near-expiry items.'],['receipt','Billing & POS','Handle everyday billing and review your point-of-sale activity in one place.'],['chart','Business dashboard','See sales, bill counts, payment totals and profit summaries at a glance.'],['wallet','Payment tracking','Review cash, UPI and outstanding Udhar balances.'],['table','Restaurant orders','Keep dine-in, takeaway and delivery workflows organized.'],['chart','Business reports','Review sales and business activity to inform daily decisions.']],
  audience:['Retail shops','Restaurants & cafes','Small businesses'],workflow:[['Organize your products','Build and maintain an organized inventory.'],['Manage daily sales','Use the billing and point-of-sale workspace.'],['Review your business','Check stock alerts, payments and sales summaries.']],version:'1.2.5',links:[{label:'Download Android APK',url:'https://archive.org/download/akaora-inventory-owner-v-1.2.5/Akaora-Inventory.apk',icon:'phone',platform:'Android',note:'APK installer · v1.2.5'}]
 },
 {
  id:'barcode',slug:'barcode-studio',name:'Akaora Barcode Studio',category:'business',accent:'#0875db',tint:'#dae7fb',
  description:'Create, design and print barcode labels with ease.',headline:'Professional labels. Made simple.',
  details:'Akaora Barcode Studio is a workspace for designing, generating and printing barcode labels for retail, inventory and warehouse needs. Start with a template or build a custom design, prepare batches and export labels for printing.',
  features:[['barcode','Barcode label design','Create standard barcode labels or start a blank design.'],['grid','Template library','Browse label layouts for retail, inventory, warehouses, boutiques and logistics.'],['printer','Print-ready sheets','Prepare A4 label sheets and print-ready layouts.'],['layers','Batch generation','Generate multiple serial or product records efficiently.'],['upload','Product data import','Bring in product data from CSV, TSV, TXT or Excel files.'],['download','Design exports','Export labels in PDF, SVG and PNG formats.']],
  audience:['Retailers','Warehouse teams','Product and label designers'],workflow:[['Choose a layout','Start with a template, a label sheet or a blank design.'],['Add label information','Configure your barcode and product information.'],['Export or print','Prepare the finished layout for your printing workflow.']],links:[{label:'Open Web App',url:'https://barcodestudio.akaoratechnologies.in/',icon:'globe',platform:'Web App',note:'Open in browser'}]
 },
 {
  id:'connect',slug:'connect',name:'Akaora Connect',category:'communication',accent:'#762be2',tint:'#eee0ff',
  description:'Chat, connect and stay in touch across platforms.',headline:'Made to connect.',
  details:'Akaora Connect brings your conversations and connections together with a simple messaging experience. Stay in touch from an Android phone, a Windows computer or directly in your browser.',
  features:[['chat','Messaging','Keep everyday conversations together in a dedicated chat workspace.'],['users','Connections','Find and stay in touch with the people you want to connect with.'],['image','Media sharing','Share content as part of your conversations.'],['phone','Android app','Get the Android APK from the official download link.'],['monitor','Windows app','Download the Windows installer for your computer.'],['globe','Web access','Open the browser-based Akaora Connect app without installing an installer.']],
  audience:['Friends & family','Everyday communication','Cross-device users'],workflow:[['Choose your platform','Download the Android or Windows app, or open the web app.'],['Open Akaora Connect','Access your account and conversations in the app.'],['Stay in touch','Connect with people and continue your conversations.']],
  links:[{label:'Open website',url:'https://connect.akaoratechnologies.in/',icon:'globe',platform:'Official website',note:'Product overview and downloads'},{label:'Download Android APK',url:'https://archive.org/download/akaora-connect/Akaora-Connect.apk',icon:'phone',platform:'Android',note:'APK installer'},{label:'Download Windows EXE',url:'https://archive.org/download/akaora-connect/Akaora-Connect-Setup.exe',icon:'monitor',platform:'Windows',note:'EXE installer'},{label:'Open Web App',url:'https://akaora-messenger.web.app/',icon:'globe',platform:'Web App',note:'No installer required'}]
 },
 {
  id:'screencast',slug:'screencast',name:'Akaora Screencast',category:'utility',accent:'#165bed',tint:'#dee8ff',
  description:'Cast your screen and share content across devices.',headline:'Your screen, on another screen.',
  details:'Akaora Screencast is designed to make screen sharing and casting more approachable. Use a dedicated casting workspace to view or present content on another compatible screen.',
  features:[['monitor','Screen casting','Bring screen content to a connected display.'],['phone','Device connection','Use the app to manage your casting connection.'],['layers','Content presentation','Make a screen easier to view on a larger display.']],
  audience:['Presentations','Personal screen sharing','Multi-device workflows'],workflow:[['Prepare your devices','Check the app and device compatibility.'],['Set up your connection','Follow the connection options shown in the app.'],['Share your screen','Choose the content you want to display.']],links:[]
 },
 {
  id:'localshare',slug:'localshare',name:'Akaora LocalShare',category:'utility',accent:'#4360e9',tint:'#e4e9ff',
  description:'Share files across nearby devices.',headline:'Move your files. Keep it simple.',
  details:'Akaora LocalShare focuses on transferring files between nearby devices. It is intended for everyday file-sharing workflows where you need to move documents or other content from one device to another.',
  features:[['folder','File sharing','Bring everyday file transfers into one dedicated utility.'],['exchange','Local transfers','Move content between nearby compatible devices.'],['layers','Device-to-device workflow','Use the app to coordinate sending and receiving files.']],
  audience:['Personal file sharing','Everyday productivity','Multi-device users'],workflow:[['Prepare the files','Choose the content you intend to share.'],['Connect your devices','Follow the app’s local sharing setup.'],['Complete the transfer','Use the available send and receive controls.']],links:[]
 },
 {
  id:'restro',slug:'restro',name:'Akaora Restro App',category:'business',accent:'#7528d8',tint:'#f0e4ff',
  description:'Restaurant staff, service and order management tools.',headline:'A smoother restaurant workflow.',
  details:'Akaora Restro App is a restaurant staff companion intended to help organize day-to-day service and order workflows. It brings restaurant-focused tools into a dedicated workspace for staff.',
  features:[['users','Staff workspace','A dedicated app for restaurant staff and service operations.'],['receipt','Order workflows','Organize restaurant order-related tasks.'],['table','Restaurant service','Support the daily flow of restaurant service.']],
  audience:['Restaurant staff','Cafe teams','Food service businesses'],workflow:[['Open the staff app','Access the restaurant workspace.'],['Review service tasks','Use the available staff and order tools.'],['Keep service organized','Follow your restaurant’s daily workflow.']],links:[]
 },
 {
  id:'calculator',slug:'calculator-billing',name:'Akaora Calculator Billing',category:'business',accent:'#7e32db',tint:'#f2e4fb',
  description:'Billing, receipts, quick totals and daily calculations.',headline:'Calculate. Bill. Get on with your day.',
  details:'Akaora Calculator Billing combines everyday calculation and billing workflows in a dedicated utility. It is designed for quick totals, price calculations and receipt-related tasks for everyday business use.',
  features:[['calculator','Quick calculations','Perform common arithmetic for everyday tasks.'],['receipt','Billing totals','Work out totals for billing and price-related workflows.'],['wallet','Receipt workflows','Keep receipt-related calculations together.']],
  audience:['Shopkeepers','Small businesses','Everyday calculations'],workflow:[['Enter your amounts','Start with the values you want to calculate.'],['Calculate a total','Use the available calculation and billing controls.'],['Review the result','Check the amounts before using them in your billing workflow.']],links:[]
 }
];
