/* All the words in the app live here, separate from the code (js/app.js).
   Every phone number, price and settings step comes from an official page, listed in each task's sources.
   Facts checked: 16 December 2026. */
window.SITE = {
  appName: 'Safe Steps',
  storageKey: 'safesteps-us-v1',
  checked: '16 December 2026',
  people: ['Jack', 'Steph'],

  questions: [
    { id: 'phone', q: 'Which phone do you have?', help: 'This helps us show you the right steps.',
      options: [{ v: 'iphone', label: 'iPhone' }, { v: 'android', label: 'Android', hint: 'for example Samsung, Google Pixel, Oppo' }] },
    { id: 'email', q: 'Which email do you use most?', help: 'Look at your email address. The part after the @ sign tells you.',
      options: [
        { v: 'gmail', label: 'Gmail', hint: 'ends in @gmail.com' },
        { v: 'icloud', label: 'iCloud (Apple)', hint: 'ends in @icloud.com, @me.com or @mac.com' },
        { v: 'outlook', label: 'Outlook or Hotmail', hint: 'ends in @outlook.com, @hotmail.com or @live.com' },
        { v: 'other', label: 'Something else' }] },
    { id: 'computer', q: 'Do you also use a computer?',
      options: [{ v: 'mac', label: 'Yes, a Mac' }, { v: 'windows', label: 'Yes, a Windows computer' }, { v: 'none', label: 'No, just my phone or tablet' }] },
    { id: 'banks', q: 'Which banks do you use?', help: 'Tap all that apply, then tap Next.', multi: true,
      options: [{ v: 'cba', label: 'CommBank' }, { v: 'stg', label: 'St.George' }, { v: 'up', label: 'Up' }, { v: 'otherbank', label: 'Another bank' }] },
    { id: 'carrier', q: 'Which phone company do you use?',
      options: [{ v: 'optus', label: 'Optus' }, { v: 'othertelco', label: 'Another company' }] }
  ],

  text: {
    welcomeTitle: 'Welcome to Safe Steps',
    welcomeBody: 'A short, step-by-step guide to making your phone, email, banking and work accounts safer.\n\nYou do it in sessions of 10 to 20 minutes. Nothing here can see your accounts, and it never asks for passwords or codes. **Everything can be done for free.**\n\nThere are **7 parts**. You can stop after any step.',
    installFirstBtn: 'Before we start: one quick step',
    startBtn: 'Let’s start',
    installTitle: 'First, put Safe Steps on your Home Screen',
    installWhy: 'Phones sometimes clear what a website remembers. Putting Safe Steps on your Home Screen keeps your progress safer, and lets it work without the internet.\n\n**Do this now, before you start.**',
    installSteps: [
      '**On an iPhone (Safari):** tap the button with **three dots (•••)**, then **Share**. If you see a **Share** button straight away (a square with an arrow pointing up), tap that. Scroll down, tap **Add to Home Screen**, then **Add**.',
      '**On an Android phone (Chrome):** tap **More** (the three dots **⋮** to the right of the address bar), tap **Install and create shortcut**, then **Install**. Follow the instructions on screen.',
      'Go to your Home Screen and open **Safe Steps** from its new icon. Carry on from there.'
    ],
    installAfter: 'From now on, open Safe Steps from that icon.',
    installDifferent: 'iPhone: if **Add to Home Screen** isn’t in the list, scroll to the bottom, tap **Edit Actions**, then tap **Add to Home Screen**.\n\nIf you can’t find it at all, that’s fine. Carry on in the browser. If your progress is ever lost, there’s a quick way to tick off finished steps.\n\nOn a computer, bookmark this page instead.',
    installSkipBtn: 'I’ve done this, or I’ll carry on here',
    whoTitle: 'Who’s using Safe Steps?',
    whoBody: 'Each person’s progress is saved separately, on this device only.',
    whoNote: 'Sharing a device? That’s fine. Just choose your name each time.',
    iAm: 'I’m {name}',
    pickOne: 'Please choose at least one, then tap Next.',
    homeTitle: 'Hi {name}',
    homeBodyNew: 'Here’s the plan. Each part takes 10 to 20 minutes. Start with Email: it’s the key to everything else.',
    homeBodyReturning: 'Welcome back. Pick up where you left off.',
    homeListTitle: 'Your 7 parts',
    allDone: '**You’ve done every step.** Nice work. Come back any time to look things up, or tap “Something’s gone wrong” if you need it.',
    freePaidLink: 'Do I need to pay for anything? (Free or paid?)',
    sheetLink: 'Print my emergency sheet',
    restoreLink: 'Lost your progress? Tick off steps you’ve done',
    settingsLink: 'Change my answers, or switch person',
    status: { todo: 'To do', done: 'Done', later: 'Later', skipped: 'Skipped' },
    optionalBadge: 'Fine to skip for now',
    notForMe: 'This doesn’t apply to me',
    paidLink: 'Is there a paid option? See “Free or paid?”',
    checkTitle: 'Check it worked',
    doneBtn: 'Yes, it worked',
    genericDifferent: 'Apps and phones change a little after updates, so the words may not match exactly. Look for the closest match.\n\nIf you can’t see anything like it, don’t guess. Tap **I’m stuck** below.',
    readyTitle: 'Ready?',
    readyBody: 'This step changes how you sign in. Before you start, tap each line that’s true for you.',
    readyItems: [
      'My recovery phone number and email are correct (from the Email part)',
      'I can sign in with my current password right now',
      'I have 15 quiet minutes with no interruptions',
      'I’m signed in on this phone, and I’ll stay signed in until the new password works'
    ],
    readyNote: 'Tap all four lines to carry on. If any aren’t true today, choose “Not today”.',
    readyAllSet: 'All set. Carry on when you’re ready.',
    readyGo: 'I’m ready, carry on',
    readyNotYet: 'Not today, save it for later',
    stuckTitle: 'Let’s sort it out',
    stuckTry: 'Try this first',
    stuckRetry: 'Try again',
    stopTitle: 'Or stop safely here',
    stopReassure: 'Stopping is completely fine. Nothing breaks if you leave this step half-done. It will be waiting when you come back.',
    callHelper: 'It can help to have someone you trust look at it with you. For account problems, use the company’s official app or help page, never a number from a search result.',
    stopBtn: 'Stop here and save it for later',
    genericFix: 'Go back one screen and read the step again slowly. Small buttons are easy to miss. Try scrolling down a little.',
    genericStop: 'Close the Settings or website you have open. Your phone and accounts stay exactly as they were.',
    summaryDone: 'That part is done',
    summaryPart: 'Nice work so far',
    goodPlaceToStop: '**This is a good place to stop.** The next part will be here whenever you’re ready.',
    restoreTitle: 'Tick off steps you’ve already done',
    restoreBody: 'If your progress was lost, tap each step you’ve already finished. Tap again to untick it.',
    settingsTitle: 'Settings',
    settingsYouAre: 'You’re using Safe Steps as {name}.',
    switchPerson: 'Switch person',
    changeAnswers: 'Change my answers (phone, email, banks)',
    installAgain: 'How to put Safe Steps on my Home Screen',
    clearMine: 'Clear my progress',
    clearConfirm: 'Clear all progress for {name} on this device? This can’t be undone.',
    privacy: '**Your privacy:** Safe Steps only remembers your name choice, your button answers and which steps you’ve done, on this device only. It never asks for passwords, codes or account details, and it has no ads or tracking.'
  },

  categories: [
    { id: 'email', title: 'Email: make sure you can always get back in', minutes: 15,
      intro: 'Your email can reset almost every other password you have. So it comes first.\n\nYou’ll check your **recovery details** are right, and turn on **2-step verification** where you can, so a stolen password alone isn’t enough to get in.',
      summary: 'Your email can now be recovered if you’re ever locked out, and it needs more than a password to get in. That protects the account that unlocks all the others.' },
    { id: 'passwords', title: 'Passwords: one place, all different', minutes: 20,
      intro: 'Reusing a password means one leak can open many accounts. The fix is a **password manager**: it remembers a different password for every site, so you don’t have to.\n\nThe free choice here is **Google Password Manager**. It works on Android, and on iPhone and computers through Chrome, with the Google account you already have. (Apple’s Passwords app is also good if you only use Apple devices.)',
      summary: 'Your passwords now have one safe home, and your email has a new, unique password.\n\n**Over the coming weeks:** each time you sign in to something, let the password manager suggest a new strong password for it. One account at a time, starting with the ones Password Checkup flagged.' },
    { id: 'phone', title: 'Your phone', minutes: 15,
      intro: 'Your phone holds your codes, your banking apps and your email. In this part you’ll make sure it updates itself, and that you could find, lock or erase it if it’s lost.',
      summary: 'Your phone keeps itself up to date, and you know how to find, lock or erase it if it’s lost.' },
    { id: 'banking', title: 'Banking: payments and phone calls', minutes: 20,
      intro: 'Most bank scams work by getting **you** to send money: through a fake “fraud team” call, or changed payment details. This part sets up simple habits that stop both.',
      summary: 'You have your banks’ real numbers saved, and you know the golden rule: **if “the bank” calls you, hang up and call back on the number you saved.** New payees get checked before you pay.' },
    { id: 'work', title: 'Social and work accounts', minutes: 20,
      intro: 'Social media, myGov and work accounts are popular targets. A hijacked social account gets used to scam your friends. A fake “our bank details have changed” email can redirect money.\n\nSkip anything that doesn’t apply to you.',
      summary: 'Your government and social accounts are harder to take over, and you have a clear process for invoices and changed bank details.' },
    { id: 'scams', title: 'Spotting scams', minutes: 15,
      intro: 'Scams are getting more convincing. A few habits beat almost all of them.',
      summary: 'You have a family code word and three rules: **hang up and call back**, **never search for support numbers**, and **never let anyone who contacted you control your device**.' },
    { id: 'recovery', title: 'Recovery plan, including travel', minutes: 20,
      intro: 'Last part. You’ll put backup codes and the right numbers on paper, so you can get back in even if your phone is lost, including overseas.',
      summary: 'You have a printed plan with numbers you trust, including from overseas. **That’s everything.** No one can promise complete protection, but you’ve done the things that matter most.' }
  ],

  tasks: [
    /* ---------- 1. Email ---------- */
    { id: 'email-gmail', cat: 'email', show: { email: ['gmail'] }, minutes: 5,
      title: 'Check your Gmail recovery phone and email',
      device: 'Phone or computer',
      why: 'If you forget your password or someone gets in, Google uses your recovery phone and email to get you back in. If they’re old or wrong, you could be locked out for good.',
      steps: [
        { do: 'Open your browser, go to **myaccount.google.com** and sign in if asked.', see: 'Your Google Account page.' },
        { do: 'Tap **Security & sign-in**.', see: 'A section called **How you sign in to Google**.' },
        { do: 'Check your **recovery phone** is your current mobile number. Add or update it if not.', different: 'Google says a changed recovery phone can take **up to 7 days** to take effect, and codes may go to the old details for 7 days.' },
        { do: 'Check your **recovery email** is an address you can still open, other than this one.' }
      ],
      check: 'Under **How you sign in to Google**, your recovery phone shows your current number and your recovery email is an address you can open.',
      stuck: { fix: 'If you can’t see **Security & sign-in**, make sure you’re signed in, and look for it as a tab or in the menu.' },
      sources: [{ label: 'Google: Set up recovery options', url: 'https://support.google.com/accounts/answer/183723' }] },

    { id: 'email-2sv', cat: 'email', show: { email: ['gmail'] }, minutes: 10,
      title: 'Turn on 2-Step Verification for Gmail',
      device: 'Phone or computer',
      why: 'With 2-Step Verification, someone who steals your password still can’t get in without your phone. Google recommends **Google prompts** (a tap on your phone) over text codes, because prompts help protect against SIM swap scams.',
      steps: [
        { do: 'Go to **myaccount.google.com** and tap **Security & sign-in**.', see: 'The section **How you sign in to Google**.' },
        { do: 'Tap **Turn on 2-Step Verification**, and follow the steps.', different: 'If 2-Step Verification is already **on**, great. You’re done with this step.' },
        { do: 'When asked how to verify, choose **Google prompts** if offered.', more: 'A prompt appears on your phone when you sign in. If you ever get one when you’re **not** signing in, don’t approve it.' }
      ],
      check: 'Under **How you sign in to Google**, **2-Step Verification** shows as on.',
      stuck: { fix: 'If Google asks for a phone number first, use your current mobile, then carry on.' },
      sources: [{ label: 'Google: Turn on 2-Step Verification', url: 'https://support.google.com/accounts/answer/185839' }] },

    { id: 'email-icloud', cat: 'email', show: { email: ['icloud'] }, minutes: 10,
      title: 'Check your Apple Account trusted phone number',
      device: 'iPhone or Mac',
      why: 'Apple sends sign-in codes to your trusted phone number and devices. If the number is old, you could be locked out. Apple suggests also adding a number that isn’t tied to your iPhone.',
      steps: [
        { do: 'On iPhone, open **Settings** and tap **your name**.', more: 'On a Mac: Apple menu, then **System Settings**, then your name.' },
        { do: 'Tap **Sign-In & Security**, then **Two-Factor Authentication**.', see: 'A list of trusted phone numbers.', different: 'If two-factor authentication is off, turn it on and enter a trusted phone number.' },
        { do: 'Check your current mobile is listed. To add another, tap **Add Trusted Phone Number** (below the list).', more: 'A second number you can get texts on is a good backup.' }
      ],
      check: 'Your current mobile number is listed as a trusted phone number.',
      stuck: { fix: 'You can also do this in a browser at **account.apple.com**, under **Sign-In and Security**.' },
      sources: [{ label: 'Apple: Trusted phone numbers and devices', url: 'https://support.apple.com/en-au/122621' }, { label: 'Apple: Two-factor authentication', url: 'https://support.apple.com/en-au/102660' }] },

    { id: 'email-outlook', cat: 'email', show: { email: ['outlook'] }, minutes: 10,
      title: 'Check your Microsoft sign-in methods',
      device: 'Phone or computer',
      why: 'Microsoft uses your security info to confirm it’s you and to get you back in. Microsoft warns that if you lose all your sign-in methods, you may not be able to recover the account.',
      steps: [
        { do: 'Go to **account.microsoft.com/security** and sign in.', see: 'Microsoft’s security page.' },
        { do: 'Tap **Manage how I sign in**.', see: 'The ways you can sign in or verify.' },
        { do: 'Check you can use at least two of them today. Remove anything old.', more: 'Microsoft is moving away from text-message codes for personal accounts and recommends passkeys. Adding a phone number may not be offered.' }
      ],
      check: 'You can see at least two sign-in methods that you can use today.',
      stuck: { fix: 'Two-step verification settings are under **Additional security** on the same page.' },
      sources: [{ label: 'Microsoft: Security info and verification codes', url: 'https://support.microsoft.com/en-us/accounts-billing/manage/microsoft-account-security-info-verification-codes' }] },

    { id: 'email-other', cat: 'email', show: { email: ['other'] }, minutes: 10,
      title: 'Check your email’s recovery details',
      device: 'Any device',
      why: 'Every email company has recovery details, and most have 2-step verification. The menus differ, so use the company’s own help pages.',
      steps: [
        { do: 'Sign in to your email on the company’s website, typed in yourself.' },
        { do: 'Look for **Security** or **Account** settings, and check your recovery phone and recovery email are current.' },
        { do: 'If 2-step verification (sometimes called two-factor) is offered, turn it on.', more: 'If the menus are confusing, use the help pages on the company’s own website. Don’t use a search result.' }
      ],
      check: 'Your recovery phone and email are current, and 2-step verification is on if offered.',
      stuck: { fix: 'If you can’t find the settings, leave this for now and ask someone you trust to look with you.' },
      sources: [{ label: 'Google: Set up recovery options (an example of what to look for)', url: 'https://support.google.com/accounts/answer/183723' }] },

    /* ---------- 2. Passwords ---------- */
    { id: 'gpm-android', cat: 'passwords', show: { phone: ['android'] }, minutes: 5,
      title: 'Turn on Google Password Manager',
      device: 'Android',
      why: 'Google Password Manager is built into Android. It saves passwords and fills them in for you, protected by your Google account.',
      steps: [
        { do: 'Open your phone’s **Settings** app.' },
        { do: 'Find **Google**, then **Password Manager**.', different: 'Menus vary by phone. Search Settings for “Password Manager”.' },
        { do: 'Open its **Settings** and turn on **Offer to save passwords**.' }
      ],
      check: 'Next time you sign in to a website or app, your phone offers to save the password. Tap **Save**.',
      stuck: { fix: 'Search your Settings app for “Password Manager”.' },
      paid: true,
      sources: [{ label: 'Google: Manage passwords in Android', url: 'https://support.google.com/accounts/answer/6197437?co=GENIE.Platform%3DAndroid' }] },

    { id: 'gpm-iphone', cat: 'passwords', show: { phone: ['iphone'] }, minutes: 8,
      title: 'Use Google Password Manager on your iPhone',
      device: 'iPhone, with the Chrome app',
      why: 'Google Password Manager means the same passwords work on iPhone, Android and any computer with Chrome. You’ll need the free **Chrome** app, signed in to your Google account.',
      steps: [
        { do: 'Open **Chrome**, tap **More** (•••), then **Settings**, then **Autofill and passwords**, then **Password Manager**.', see: 'Your saved Google passwords, and **Offer to Save Passwords**.' },
        { do: 'Turn on **Offer to Save Passwords**.' },
        { do: 'Now open your iPhone **Settings**, tap **General**, then **AutoFill & Passwords**.', different: 'On some iPhones this is **Settings**, then **Passwords**, then **Password Options**.' },
        { do: 'Turn on **AutoFill Passwords and Passkeys**, and select **Chrome**.', more: 'This lets your iPhone fill in your Google passwords in other apps too.' }
      ],
      check: 'Go to any app’s sign-in screen and tap the password box. Your iPhone offers a password from Chrome.',
      stuck: { fix: 'Make sure you’re signed in to Chrome with your Google account.',
        stop: 'If you’d rather keep it simple, Apple’s built-in Passwords app is also a good free choice on iPhone.' },
      paid: true,
      sources: [{ label: 'Apple: Turn on AutoFill', url: 'https://support.apple.com/en-au/120758' }, { label: 'Google: Use saved passwords in other iPhone apps', url: 'https://support.google.com/chrome/answer/10400619' }, { label: 'Google: Manage passwords in Chrome (iPhone)', url: 'https://support.google.com/chrome/answer/95606?co=GENIE.Platform%3DiOS' }] },

    { id: 'pw-checkup', cat: 'passwords', minutes: 3,
      title: 'Run Password Checkup',
      device: 'Phone or computer',
      why: 'Password Checkup flags saved passwords that have turned up in a data leak. That’s your list of which accounts to fix first.',
      steps: [
        { do: 'Go to **passwords.google.com** and sign in.' },
        { do: 'Tap **Go to Password Checkup**, then **Check passwords**.' },
        { do: '**Don’t try to fix everything today.** Note the top few, starting with banking, myGov and email.', more: 'Change them one at a time over the coming weeks, letting the password manager suggest a new one each time.' }
      ],
      check: 'You’ve seen your Password Checkup results and know which accounts to fix first.',
      stuck: { fix: 'If you have no saved passwords yet, that’s fine. Come back after a few weeks of using the password manager.' },
      sources: [{ label: 'Google: Password Checkup', url: 'https://support.google.com/accounts/answer/9457609' }] },

    { id: 'pw-gmail', cat: 'passwords', show: { email: ['gmail'] }, minutes: 8, ready: true,
      title: 'Give your Gmail a new, unique password',
      device: 'Phone or computer',
      why: 'Your email can reset everything else, so it needs a password you use nowhere else. One account only today.',
      before: 'When you change your password, Google signs you out everywhere **except the devices you use to confirm it’s you**. Other devices will ask for the new password. That’s expected.',
      steps: [
        { do: 'Go to **myaccount.google.com** and tap **Security & sign-in**.' },
        { do: 'Under **How you sign in to Google**, tap **Password**. Sign in again if asked.' },
        { do: 'Enter a new password and tap **Change Password**.', more: 'Use a long passphrase of four or more unrelated words, or let your password manager suggest one. Make sure it’s saved in the password manager.' }
      ],
      check: 'Test it: open **myaccount.google.com** in a private browser window (or on another device) and sign in with the **new** password. If it works, you’re done. Stay signed in on your phone.',
      stuck: { fix: 'If Google says the password isn’t allowed, it may be too short or used before. Make it longer.', stop: 'Stay signed in on this phone. If you didn’t finish, your old password still works.' },
      sources: [{ label: 'Google: Change or reset your password', url: 'https://support.google.com/accounts/answer/41078' }] },

    { id: 'pw-icloud', cat: 'passwords', show: { email: ['icloud'], phone: ['iphone'] }, minutes: 8, ready: true,
      title: 'Give your Apple Account a new, unique password',
      device: 'iPhone',
      why: 'Your Apple Account protects your iCloud email, photos and backups. It needs a password you use nowhere else.',
      steps: [
        { do: 'Open **Settings**, tap **your name**, then **Sign-In & Security**, then **Change Password**.', see: 'Your iPhone asks for your passcode.' },
        { do: 'Enter a new password twice and tap **Change**.', more: 'Write this one down somewhere safe at home too. If you lose your iPhone, you can’t look it up in an app on that phone.' },
        { do: 'Choose **Keep All Devices Signed In** while you check the new password works.' }
      ],
      check: 'Test it: sign in at **account.apple.com** in a browser with the **new** password. That doesn’t sign you out of your iPhone.',
      stuck: { fix: 'If it’s not accepted, make it longer and try again.', stop: 'Stay signed in on this iPhone. If you didn’t finish, your old password still works.' },
      sources: [{ label: 'Apple: Change your Apple Account password', url: 'https://support.apple.com/en-au/101567' }] },

    { id: 'pw-outlook', cat: 'passwords', show: { email: ['outlook'] }, minutes: 8, ready: true,
      title: 'Give your Outlook a new, unique password',
      device: 'Phone or computer',
      why: 'Your email can reset everything else, so it needs a password you use nowhere else.',
      steps: [
        { do: 'Go to **account.microsoft.com**, sign in, then go to **Security**.' },
        { do: 'Select the **Change Password** link at the top of the page.', different: 'Microsoft may ask you to confirm it’s you first.' },
        { do: 'Enter your new password and select **Save**.', more: 'Make sure it’s saved in your password manager.' }
      ],
      check: 'Test it: sign in at **outlook.com** in a private browser window with the **new** password. Stay signed in on your phone until it works.',
      stuck: { fix: 'If it’s not accepted, make it longer and try again.', stop: 'Stay signed in on this phone. If you didn’t finish, your old password still works.' },
      sources: [{ label: 'Microsoft: Change your account password', url: 'https://support.microsoft.com/en-us/account-billing/change-your-microsoft-account-password-fdde885b-86da-2965-69fd-4871309ef1f1' }] },

    /* ---------- 3. Phone ---------- */
    { id: 'updates-iphone', cat: 'phone', show: { phone: ['iphone'] }, minutes: 5,
      title: 'Let your iPhone update itself',
      device: 'iPhone',
      why: 'Updates fix security holes that criminals use. Automatic updates mean you never have to think about it.',
      steps: [
        { do: 'Open **Settings**, tap **General**, then **Software Update**.' },
        { do: 'Tap **Automatic Updates** and turn it on.' }
      ],
      check: 'Under **Software Update**, **Automatic Updates** shows as on.',
      stuck: { fix: 'If an update is waiting, it’s fine to install it later tonight while the phone charges.' },
      sources: [{ label: 'Apple: Update your iPhone', url: 'https://support.apple.com/en-au/118575' }] },

    { id: 'updates-android', cat: 'phone', show: { phone: ['android'] }, minutes: 5,
      title: 'Check your Android phone is up to date',
      device: 'Android',
      why: 'Updates fix security holes that criminals use. Google says most system updates and security patches install automatically, but it’s worth checking yours is current.',
      steps: [
        { do: 'Open your phone’s **Settings** app, then tap **System**, then **Software updates**.', different: 'Menus vary by phone maker. Search Settings for “update”.' },
        { do: 'If an update is waiting, install it. Your phone may restart.' }
      ],
      check: 'Your phone says it’s up to date.',
      stuck: { fix: 'Update schedules vary by phone maker and carrier. If your phone hasn’t had an update in a long time, it may no longer get them. That’s worth knowing when you next replace it.' },
      sources: [{ label: 'Google: Check and update your Android version', url: 'https://support.google.com/android/answer/7680439' }] },

    { id: 'findmy-iphone', cat: 'phone', show: { phone: ['iphone'] }, minutes: 3,
      title: 'Know how to find a lost iPhone',
      device: 'iPhone',
      why: 'If your iPhone is lost or stolen, you can find it, mark it as lost, or erase it from another device.',
      steps: [
        { do: 'On another Apple device, open **Find My**. Or on any computer, go to **icloud.com/find**.' },
        { do: 'Choose your iPhone under **Devices**. From there you can play a sound, mark it as lost, or erase it.', more: 'Have a look once now, just to see where things are. Don’t erase it!' }
      ],
      check: 'You’ve seen your iPhone in Find My, or know where to look.',
      stuck: { fix: 'Make sure you’re signed in with the same Apple Account as your iPhone.' },
      sources: [{ label: 'Apple: If your iPhone is lost or stolen', url: 'https://support.apple.com/en-au/104978' }] },

    { id: 'findhub-android', cat: 'phone', show: { phone: ['android'] }, minutes: 3,
      title: 'Know how to find a lost Android phone',
      device: 'Android',
      why: 'If your phone is lost or stolen, you can find, lock or erase it with Google’s Find Hub. It’s on automatically once your Google account is added.',
      steps: [
        { do: 'On a computer or another phone, go to **google.com/android/find** and sign in. On another Android phone, you can use the **Find Hub** app.' },
        { do: 'Select your phone. You can **Mark as lost** (locks it and shows a message) or **Factory reset** to erase it.', more: 'After erasing, the phone needs your Google Account password to be used again. Just have a look once now. Don’t erase it!' }
      ],
      check: 'You’ve seen your phone in Find Hub, or know where to look.',
      stuck: { fix: 'Make sure you sign in with the same Google account as your phone.' },
      sources: [{ label: 'Google: Find, secure or erase a lost Android device', url: 'https://support.google.com/android/answer/6160491' }] },

    { id: 'recovery-contact', cat: 'phone', show: { phone: ['iphone'] }, minutes: 5,
      title: 'Add an Apple recovery contact',
      device: 'iPhone',
      why: 'If you’re ever locked out of your Apple Account, a recovery contact can get a code to help you back in. They get no access to your account.',
      before: 'They need an Apple device, and you both need iMessage turned on.',
      steps: [
        { do: 'Open **Settings**, tap **your name**, then **Sign-In & Security**, then **Recovery Contacts**.' },
        { do: 'Tap **Add Recovery Contact** and follow the steps. Choose someone you trust, or tap **Choose Someone Else**.', more: 'Family Sharing members are added straight away. Others accept the invitation in Messages.' }
      ],
      check: 'After they accept, you’ll see a message that they’ve been added. Remember who you chose: Apple doesn’t know who your recovery contacts are.',
      stuck: { fix: 'Update your iPhone first, then try again.' },
      sources: [{ label: 'Apple: Set up a recovery contact', url: 'https://support.apple.com/en-au/102641' }] },

    { id: 'stolen-device', cat: 'phone', show: { phone: ['iphone'] }, minutes: 3,
      optional: 'When you’re away from familiar places, important changes need Face ID or Touch ID and then **a one-hour wait**. That’s the point: a thief can’t change your account quickly. But it can be inconvenient while travelling, so it’s fine to leave this for later.',
      title: 'Turn on Stolen Device Protection',
      device: 'iPhone',
      why: 'If a thief watches you type your passcode and then steals your phone, this stops them quickly changing your Apple Account.',
      steps: [
        { do: 'Open **Settings** and tap **Face ID & Passcode** (or **Touch ID & Passcode**). Enter your passcode.' },
        { do: 'Tap **Stolen Device Protection** and turn it on.', more: 'Leave it on **Away from Familiar Locations**.' }
      ],
      check: 'The **Stolen Device Protection** switch is on.',
      stuck: { fix: 'Update your iPhone first, then look again.', stop: 'Leave it off. That’s fine.' },
      sources: [{ label: 'Apple: Stolen Device Protection', url: 'https://support.apple.com/en-au/guide/iphone/iph17105538b/ios' }, { label: 'Apple: About Stolen Device Protection', url: 'https://support.apple.com/en-au/120340' }] },

    /* ---------- 4. Banking ---------- */
    { id: 'bank-number', cat: 'banking', minutes: 5,
      title: 'Save your banks’ real numbers',
      device: 'Phone',
      why: 'When someone says they’re from your bank, the safest move is to hang up and **call back on a number you already trust**. Save it now so you never look it up in a hurry.',
      steps: [
        { do: 'Here are the numbers from your banks’ official websites. You can check them against the back of your card.',
          more: { byAnswer: 'banks', cba: 'CommBank: [tel:13 2221]. From overseas, 24/7: [tel:+61 2 9999 3283].', stg: 'St.George: fraud or a payment you don’t recognise [tel:1300 301 217] (from overseas [tel:+61 2 9155 7577]); general help [tel:13 33 30].', up: 'Up: [tel:1300 002 258], or **Talk to Us** in the Up app.', otherbank: 'Another bank: use the number on the back of your card or in its app.' } },
        { do: 'Save each one in your Contacts with the word **REAL** in the name, for example “CommBank REAL”.', more: 'On iPhone: **Contacts**, then **+**, then the name and number, then **Done**.' }
      ],
      check: 'Search your Contacts for “REAL”. Your banks appear with the right numbers.',
      stuck: { fix: 'Writing them on paper works too. They’ll also be on your printed emergency sheet.' },
      sources: [{ label: 'CommBank: How to report a scam', url: 'https://www.commbank.com.au/support/security/how-to-report-a-scam.html' }, { label: 'CommBank: Overseas help', url: 'https://www.commbank.com.au/support/overseas.html' },
        { label: 'St.George: How to report', url: 'https://www.stgeorge.com.au/online-services/security-centre/how-to-report' }, { label: 'St.George: Contact us', url: 'https://www.stgeorge.com.au/contact-us' },
        { label: 'Up: Scams', url: 'https://up.com.au/scams/' }, { label: 'Apple: Add contacts on iPhone', url: 'https://support.apple.com/en-au/guide/iphone/iph3e0ca2db/ios' }] },

    { id: 'bank-callercheck', cat: 'banking', show: { banks: ['cba'] }, minutes: 3,
      title: 'CommBank: ask callers to use CallerCheck',
      device: 'CommBank app',
      why: '**CallerCheck** proves a call is really from CommBank by sending a message to your CommBank app while you’re on the phone.',
      steps: [
        { do: 'If someone calls saying they’re from CommBank, ask them to **use CallerCheck**.' },
        { do: 'A notification arrives in your CommBank app. Log in, tap the message, and if it matches your call, select **Yes, I want to continue**.' },
        { do: '**If you get a CallerCheck message and you’re not on a call with CommBank, choose No.**', more: 'CommBank says this locks NetBank and the app as a precaution and puts you in touch with its fraud team.' }
      ],
      check: 'You know to say “Please use CallerCheck”, and that hanging up and calling [tel:13 2221] always works too.',
      stuck: { fix: 'You never have to use CallerCheck. Hanging up and calling back on the number you saved always works.' },
      sources: [{ label: 'CommBank: CallerCheck', url: 'https://www.commbank.com.au/support/security/callercheck.html' }] },

    { id: 'bank-newpayee', cat: 'banking', minutes: 5,
      title: 'Check new payees before you pay',
      device: 'Banking app',
      why: 'Scammers send real-looking invoices with their own bank details. Many banks can now warn you when the name doesn’t match the account.',
      steps: [
        { do: 'When paying someone new by BSB and account number, **read the name-check result** your bank shows.',
          more: { byAnswer: 'banks', cba: 'CommBank calls this **NameCheck**. It checks first-time payments and shows a result. It can’t guarantee a match, and it doesn’t apply to PayID (PayID already shows the registered name).', up: 'Up may show how likely it is that the name matches, and may decline payments that don’t match (Confirmation of Payee).', stg: 'St.George’s Internet Banking transfer help says it won’t check the account name you enter, so the phone check in the next step matters even more.', otherbank: 'Many banks now show whether the name matches the account (Confirmation of Payee). Read it before you confirm.' } },
        { do: 'If it says the name **doesn’t match**, stop. Call the person or business on a number you already have, **not** one from the invoice or email.' },
        { do: 'For a big first payment, consider sending a small amount first, then confirming by phone that it arrived.' }
      ],
      check: 'You know to read the name check, and to confirm by phone on a known number if anything looks off.',
      stuck: { fix: 'If in doubt, don’t pay yet. A real business won’t mind you checking.' },
      sources: [{ label: 'CommBank: NameCheck', url: 'https://www.commbank.com.au/support/security/namecheck.html' }, { label: 'Up: Terms (Confirmation of Payee)', url: 'https://up.com.au/product-terms/section-n/' }, { label: 'St.George: Transferring money FAQs', url: 'https://www.stgeorge.com.au/online-services/internet-banking/faqs/transferring-money-faqs' }] },

    { id: 'bank-limits', cat: 'banking', show: { banks: ['stg'] }, minutes: 3,
      title: 'St.George: keep your payee limit low',
      device: 'St.George Internet Banking',
      why: 'A lower daily limit caps how much could be sent if someone got in. St.George recommends keeping the daily payee limit at **$5,000 or less**, and says you can raise it instantly when you need to.',
      steps: [
        { do: 'Sign in to St.George Internet Banking and look at your payee limit under **Payee Accounts**.', more: 'St.George’s standard limits are $5,000 per payee and $25,000 in total per day. They can be raised up to $100,000.' },
        { do: 'If yours has been raised and you don’t need it, ask St.George to lower it, using **Contact us** in the app.' }
      ],
      check: 'You know your daily payee limit, and it’s no higher than you need.',
      stuck: { fix: 'Ask in the app through **Contact us** or the virtual assistant.' },
      sources: [{ label: 'St.George: Security wellbeing check', url: 'https://www.stgeorge.com.au/online-services/security-centre/protect-yourself/security-wellbeing-check' }, { label: 'St.George: Transferring money FAQs', url: 'https://www.stgeorge.com.au/online-services/internet-banking/faqs/transferring-money-faqs' }] },

    { id: 'bank-never', cat: 'banking', minutes: 3,
      title: 'What your bank will never ask',
      device: 'Good to know',
      why: 'If a caller asks for any of these, it isn’t your bank.',
      steps: [
        { do: 'Your bank will never ask you to **move money to “keep it safe”**.' },
        { do: 'Your bank will never ask for your **password, PIN, passcode or a one-time code**.' },
        { do: 'Your bank will never ask you to **download an app** or let them access your device.' },
        { do: 'Caller ID can be faked, and scam texts can even appear in your real bank’s message thread. **The number on screen proves nothing.**' },
        { do: 'Never share your banking logins, even with family. If someone needs to help with your banking, banks have proper ways to give access that you control.' }
      ],
      check: 'You can name what your bank will never ask: to move money to keep it safe, for a password or code, or to access your device.',
      stuck: { fix: 'Just read it through. There’s nothing to set up here.' },
      sources: [{ label: 'Up: Bank impersonation scams', url: 'https://up.com.au/scams/bank-impersonation-scams/' }, { label: 'CommBank: CallerCheck', url: 'https://www.commbank.com.au/support/security/callercheck.html' }, { label: 'CommBank: Third-party access', url: 'https://www.commbank.com.au/support/third-party-access.html' }] },

    /* ---------- 5. Social and work accounts ---------- */
    { id: 'mygov', cat: 'work', minutes: 8,
      title: 'Lock down your myGov sign-in',
      device: 'myGov app or my.gov.au',
      why: 'myGov links to tax, Medicare and Centrelink, so it’s worth protecting well. myGov offers stronger sign-in options than a password and text code.',
      steps: [
        { do: 'Open the **myGov app**, or type **my.gov.au** yourself. Never use a link in an email or text.' },
        { do: 'Sign in and complete any **security review** actions myGov shows you.' },
        { do: 'Set up a stronger sign-in option if you can: **Digital ID (myID)**, a **passkey**, or an **authenticator app**.', more: 'If you use Digital ID or a passkey, myGov lets you turn off password sign-in completely.' },
        { do: 'Turn off using your **email address and mobile number as a username**, and glance at your account history for anything you don’t recognise.' }
      ],
      check: 'Your myGov account shows no outstanding security review actions, and you sign in with more than a password.',
      stuck: { fix: 'Do just the security review today. The rest can wait.' },
      sources: [{ label: 'myGov: How you can protect your myGov account', url: 'https://my.gov.au/en/about/privacy-and-security/security/how-you-can-protect-your-mygov-account' }] },

    { id: 'social', cat: 'work', minutes: 5,
      title: 'Protect your social media accounts',
      device: 'Each social app',
      why: 'Hijacked social accounts are used to message friends asking for money or codes, and they can be very hard to get back.',
      ifApplies: 'Skip this if you don’t use social media.',
      steps: [
        { do: 'In each app you use, open its **security** settings and turn on **two-factor authentication** (sometimes called 2-step).', more: 'If you’re offered an authenticator app or login approval on your phone, choose that over text messages.' },
        { do: 'In the same settings, check the **email and phone number** on the account are current.' },
        { do: 'Give each social account its own password from your password manager.' },
        { do: 'If a friend messages asking for money or a code, **call them** on a number you already have before doing anything.' }
      ],
      check: 'Two-factor is on for each social account you use, and the email and phone on each are current.',
      stuck: { fix: 'Use the help section inside the app itself. Never use a “support” account that messages you, or a number from a search result.' },
      sources: [{ label: 'Google: Turn on 2-Step Verification (why prompts beat text codes)', url: 'https://support.google.com/accounts/answer/185839' }] },

    { id: 'invoices', cat: 'work', minutes: 4,
      title: 'Invoices and “our bank details have changed”',
      device: 'Good to know',
      why: 'A common scam: a real-looking email, sometimes from a real but hacked account, says bank details have changed. The money goes to the scammer and is very hard to get back.',
      ifApplies: 'Skip this if you never send or pay invoices.',
      steps: [
        { do: '**If you’re paying:** treat any change of bank details as suspicious until you’ve confirmed it **by phone, on a number you already had**. Not one from the email or invoice.' },
        { do: '**If you’re being paid:** tell your regular clients that your bank details **won’t change by email**, and that they should call you if they ever get such a message.', more: 'A line on your invoices helps, for example: “Our bank details will never change by email. Please call to confirm any change.”' },
        { do: 'Read your bank’s name-check result on every new payee (from the Banking part).' },
        { do: 'Keep your email locked down (the Email part). Many of these scams start with a hacked mailbox.' }
      ],
      check: 'You’ll never act on emailed bank-detail changes without a phone check, and your clients know to call you too.',
      stuck: { fix: 'Just read it through. The message to clients can be sent whenever suits.' },
      sources: [{ label: 'CommBank: NameCheck (speak to the payee if the name doesn’t match)', url: 'https://www.commbank.com.au/support/security/namecheck.html' }] },

    { id: 'management', cat: 'work', minutes: 3,
      title: 'Questions for whoever manages shared work accounts',
      device: 'A conversation',
      why: 'If a manager, agent or colleague controls accounts you rely on, such as a shared bank account, email, website or social pages, their security is your security.',
      ifApplies: 'Skip this if no one else manages accounts for your work.',
      steps: [
        { do: '**Who can sign in to each account**, and does everyone have their own login? Shared passwords are hard to change when someone leaves.' },
        { do: '**Is 2-step verification on** for every shared account, and whose phone gets the codes?' },
        { do: '**Who is the recovery contact** (recovery email and phone) on each account, and what happens if that person is unavailable?' },
        { do: '**How are changes to payment details confirmed?** Ideally by a phone call on a known number, never just by email.' },
        { do: '**What happens when someone leaves?** Who removes their access and changes passwords?', more: 'You don’t need to do anything technical yourself. Ask the questions and keep the answers somewhere safe (never the passwords themselves).' }
      ],
      check: 'You’ve asked the questions, or set a time to, and know who to contact if a shared account is compromised.',
      stuck: { fix: 'Send the questions by message, then follow up in person. There’s no rush.' },
      sources: [{ label: 'Google: Set up recovery options', url: 'https://support.google.com/accounts/answer/183723' }, { label: 'Google: Turn on 2-Step Verification', url: 'https://support.google.com/accounts/answer/185839' }] },

    /* ---------- 6. Spotting scams ---------- */
    { id: 'code-word', cat: 'scams', minutes: 5,
      title: 'Agree a family code word',
      device: 'A conversation',
      why: 'Scammers pretend to be family in trouble, and can sound very convincing. A word only your family knows lets you check a call is real.',
      steps: [
        { do: '**Choose a word together, in person.** Pick something easy to remember but not guessable, and not on social media.' },
        { do: '**Don’t write it in this app, an email or a text.**' },
        { do: 'Agree to ask for it whenever someone calls as family asking for money or urgent help.' },
        { do: 'If they can’t say it, **hang up and call them back** on the number you already have.' }
      ],
      check: 'Your family knows the code word and when to use it. Safe Steps never stores it.',
      stuck: { fix: 'If you can’t agree it today, tap **Do this later**.' },
      sources: [{ label: 'Scamwatch: How scammers use technology and AI (further reading)', url: 'https://www.scamwatch.gov.au/stop-check-protect/help-to-spot-and-avoid-scams/how-scammers-use-technology-and-ai' }] },

    { id: 'golden-rules', cat: 'scams', minutes: 5,
      title: 'Three rules that stop most scams',
      device: 'Good to know',
      why: 'Almost every scam relies on one of three tricks.',
      steps: [
        { do: '**Hang up, and call back on a number you know.** Bank, government, phone company or “police”: you can always end the call and ring them yourself.' },
        { do: '**Never search online for a support number.** Fake numbers appear in search results. Use the number on your card, bill or official app.' },
        { do: '**Never let anyone who contacted you control your phone or computer.** If they ask you to install AnyDesk, TeamViewer or similar, it’s a scam. Real tech support doesn’t cold-call.' },
        { do: 'And: **pop-ups saying your device is infected are fake.** Close them. Don’t call the number.' }
      ],
      check: 'You can say the three rules: hang up and call back; never search for support numbers; never let a caller control your device.',
      stuck: { fix: 'They’re on your printed emergency sheet too.' },
      sources: [{ label: 'Up: Device control scams', url: 'https://up.com.au/scams/device-control-scams/' }, { label: 'Zip: Security', url: 'https://zip.co/au/security' }] },

    { id: 'practise', cat: 'scams', minutes: 5,
      title: 'Practise: what would you do?',
      device: 'Good to know',
      why: 'A quick practice makes it easier to stay calm when it’s real.',
      steps: [
        { do: '**An email from a regular contact:** “We’ve changed banks. Please pay this invoice to the new account below.” What do you do?' },
        { do: '**Answer:** don’t pay yet. Call them on the number you already have and confirm the change. Don’t reply to the email or use its phone number.' },
        { do: '**A call from “your bank’s fraud team”:** “Your account is under attack. Move your money to a safe account now.”' },
        { do: '**Answer:** hang up. Banks never ask you to move money. Call your bank on the number you saved, if you want to check.' },
        { do: '**A friend messages on social media:** “I’m locked out, can you send me the code that just came to your phone?”' },
        { do: '**Answer:** don’t send it. Their account may have been hijacked, and the code may be for **yours**. Call your friend on a number you already have.' },
        { do: '**A booking site or “host” asks you to pay outside the site,** by bank transfer, to secure a great deal.' },
        { do: '**Answer:** don’t. Pay only through the official booking site or app, and be wary of urgency and deals that seem too good.' }
      ],
      check: 'You got through all four.',
      stuck: { fix: 'There are no wrong answers here. It’s just practice.' },
      sources: [{ label: 'CommBank: NameCheck', url: 'https://www.commbank.com.au/support/security/namecheck.html' }, { label: 'Up: Bank impersonation scams', url: 'https://up.com.au/scams/bank-impersonation-scams/' }] },

    /* ---------- 7. Recovery plan ---------- */
    { id: 'backup-codes', cat: 'recovery', show: { email: ['gmail'] }, minutes: 5,
      title: 'Print your Google backup codes',
      device: 'Phone or computer, and a printer',
      why: 'If you lose your phone or can’t get texts (for example overseas), a backup code still gets you into your Google account. Each code works once.',
      steps: [
        { do: 'Go to **myaccount.google.com**, tap **Security & sign-in**, then **2-Step Verification** under **How you sign in to Google**.' },
        { do: 'Under **Backup codes**, follow the steps to get your codes.', different: 'You need 2-Step Verification turned on first (from the Email part).' },
        { do: 'Choose **Print codes** (or download them and print). Keep the paper somewhere safe at home, such as with your passport.', more: 'Google never asks for a backup code except when you sign in. Never give one to anyone.' }
      ],
      check: 'You have a printed set of backup codes stored safely, away from your phone.',
      stuck: { fix: 'If you can’t print, write the codes on paper by hand.' },
      sources: [{ label: 'Google: Sign in with backup codes', url: 'https://support.google.com/accounts/answer/1187538' }] },

    { id: 'print-sheet', cat: 'recovery', minutes: 4,
      title: 'Print your emergency sheet',
      device: 'Phone or computer, and a printer',
      why: 'If your phone is lost or something goes wrong, a sheet with the right numbers is the calmest thing to have.',
      steps: [
        { do: 'Open your sheet: [Open my emergency sheet](emergency.html). It shows the numbers for your banks.' },
        { do: 'Tap **Print this page**.', more: 'On iPhone, your printer and phone need to be on the same Wi-Fi. Choose your printer where it says **No Printer Selected**, then tap **Print**.' },
        { do: 'Keep a copy at home. When travelling, pack a paper copy separately from your phone.' }
      ],
      check: 'You have a printed sheet with your banks’ numbers, somewhere you’ll remember.',
      stuck: { fix: 'No printer? Copy the numbers onto paper by hand.' },
      sources: [{ label: 'Apple: Use AirPrint', url: 'https://support.apple.com/en-au/109349' }] },

    { id: 'travel', cat: 'recovery', minutes: 8,
      title: 'Before you travel overseas',
      device: 'Good to know',
      why: 'Losing your phone overseas is stressful, and text-message codes may not arrive. A little preparation makes it manageable.',
      ifApplies: 'Skip this if you have no overseas travel coming up. You can come back to it later.',
      steps: [
        { do: '**Tell your bank you’re travelling, and save its overseas number.**', more: { byAnswer: 'banks', cba: 'CommBank asks you to tell it where and when you’re travelling. Its overseas line is open 24/7: [tel:+61 2 9999 3283]. CommBank says you can call reverse charge through an international operator from a landline.', stg: 'St.George from overseas: fraud [tel:+61 2 9155 7577], general help [tel:+61 2 9155 7870].', up: 'Up: use **Talk to Us** in the Up app while overseas. (1300 numbers generally can’t be called from outside Australia.)', otherbank: 'Check your bank’s website for its overseas number.' } },
        { do: '**Pack your backup codes** separately from your phone, or leave a copy with someone you trust at home.' },
        { do: '**Keep a second device signed in** to your email and banking, if you can. Apple can show sign-in codes on a trusted device without a text, and Google prompts work without a text too.' },
        { do: '**Know your lost-phone steps:** find or lock it, call your bank, call your phone company. They’re in the next step.' },
        { do: '**Book and pay only through official sites and apps**, and be wary of urgent messages about bookings.' }
      ],
      check: 'Your bank knows your plans, its overseas number is saved and on your sheet, and your backup codes are packed separately from your phone.',
      stuck: { fix: 'Start with just the first step: tell your bank.' },
      sources: [{ label: 'CommBank: Overseas help', url: 'https://www.commbank.com.au/support/overseas.html' }, { label: 'St.George: How to report', url: 'https://www.stgeorge.com.au/online-services/security-centre/how-to-report' }, { label: 'St.George: Contact us', url: 'https://www.stgeorge.com.au/contact-us' }, { label: 'Up: Contact details', url: 'https://up.com.au/product-terms/contact-details/' }, { label: 'Apple: Two-factor authentication', url: 'https://support.apple.com/en-au/102660' }, { label: 'Google: Turn on 2-Step Verification', url: 'https://support.google.com/accounts/answer/185839' }, { label: 'Google: Sign in with backup codes', url: 'https://support.google.com/accounts/answer/1187538' }] },

    { id: 'lost-phone', cat: 'recovery', minutes: 3,
      title: 'If your phone is lost or stolen',
      device: 'Good to know',
      why: 'Knowing these steps ahead of time takes the panic out of it.',
      steps: [
        { do: '**Find, lock or erase it** from another device.', more: { byAnswer: 'phone', iphone: 'iPhone: **Find My** on another Apple device, or **icloud.com/find**.', android: 'Android: **google.com/android/find**, or the Find Hub app on another Android phone.' } },
        { do: '**Call your bank** to lock your cards and app.', more: { byAnswer: 'banks', cba: 'CommBank cards can be locked in the CommBank app, or call [tel:13 2221].', stg: 'St.George cards can be locked for up to 15 days in the app or Internet Banking.', up: 'Up asks you to call [tel:1300 002 258] straight away if your device is lost or stolen.', otherbank: 'Use the number on your emergency sheet.' } },
        { do: '**Call your phone company** from another phone to stop your SIM being used.', more: { byAnswer: 'carrier', optus: 'Optus: [tel:133 937], or the My Optus app.', 'default': 'Use the number on your phone bill.' } },
        { do: '**Change your email password** from another device once you’re safe, and check your bank accounts for anything unusual.' }
      ],
      check: 'You know the four steps: find or lock it, call your bank, call your phone company, change your email password.',
      stuck: { fix: 'They’re on your emergency sheet too.' },
      sources: [{ label: 'Apple: If your iPhone is lost or stolen', url: 'https://support.apple.com/en-au/104978' }, { label: 'Google: Find, secure or erase a lost Android device', url: 'https://support.google.com/android/answer/6160491' },
        { label: 'CommBank: CommBank app', url: 'https://www.commbank.com.au/digital-banking/commbank-app.html' }, { label: 'St.George: Card services', url: 'https://www.stgeorge.com.au/online-services/internet-banking/card-services' }, { label: 'Up: Security', url: 'https://up.com.au/security/' }, { label: 'Optus: Cyberattack support', url: 'https://www.optus.com.au/support/cyberresponse' }] }
  ],

  emergency: {
    title: 'Something’s gone wrong',
    intro: '**Take a breath.** Most problems can be fixed, especially when you act early. Work through these in order.',
    sections: [
      { title: 'In the first 10 minutes', steps: [
        { text: '**If someone is on the phone, or controlling your screen: hang up now.** Real banks and companies are fine with you calling back.' },
        { text: 'If a website or pop-up is telling you to call a number, **don’t call it**. Close it, or restart the device.' },
        { text: 'If money is involved, **call your bank now** using a number below or on the back of your card. Say: “I think I’ve been scammed.” Acting fast gives the best chance of stopping a payment.' },
        { text: '**Don’t search online** for a support number. Use the numbers on this page, your card, or the official app.' }] },
      { title: 'In the first hour', steps: [
        { text: 'If you gave out a password, change it from a device you trust, **starting with your email**. Then check your email’s recovery phone and email haven’t been changed.' },
        { text: 'If you installed an app because someone told you to, uninstall it, and don’t use that device for banking until it’s been checked.' },
        { text: 'If your phone suddenly shows **No Service** or **SOS** when it shouldn’t, call your phone company from another phone. Ask whether your number was moved to another SIM.' },
        { text: 'If a social or work account was taken over, use the service’s official recovery page, and warn your contacts that messages from it may be fake.' }] },
      { title: 'In the first day', steps: [
        { text: 'If ID details such as your licence, passport or Medicare number were shared, call **IDCARE** (free, government-funded support).' },
        { text: 'Write down what happened: times, names, numbers, amounts. Your bank may ask.' },
        { text: 'Report the scam at [scamwatch.gov.au](https://www.scamwatch.gov.au/).' },
        { text: 'If you’re not happy with your bank’s response, complain to the bank first, then to **AFCA**, the free, independent complaints service.' },
        { text: 'Be wary of anyone offering to **recover your money** for a fee. That’s a common follow-up scam.' }] }
    ],
    numbersTitle: 'Numbers you can trust',
    numbers: [
      { who: 'CommBank', tel: '13 2221', note: 'Scams and fraud. You can also message CommBank in the app at any time.', show: { banks: ['cba'] } },
      { who: 'CommBank from overseas', tel: '+61 2 9999 3283', note: '24/7', show: { banks: ['cba'] } },
      { who: 'St.George: fraud or a payment you don’t recognise', tel: '1300 301 217', note: 'From overseas: +61 2 9155 7577', show: { banks: ['stg'] } },
      { who: 'St.George: general help', tel: '13 33 30', note: '8am to 8pm Monday to Friday, 9am to 6pm Saturday. From overseas: +61 2 9155 7870', show: { banks: ['stg'] } },
      { who: 'Up', tel: '1300 002 258', note: 'Or Talk to Us in the Up app (use the app when overseas).', show: { banks: ['up'] } },
      { who: 'Another bank', tel: '', note: 'Use the number on the back of your card or in your bank’s app.', show: { banks: ['otherbank'] }, noTel: true },
      { who: 'Optus', tel: '133 937', note: 'Or the My Optus app, which Optus says is the safest way to contact them.', show: { carrier: ['optus'] } },
      { who: 'IDCARE (identity and scam support)', tel: '1800 595 160', note: 'Free. Monday to Friday, 7am to 7pm (AEST).' },
      { who: 'AFCA (complaints about a bank)', tel: '1800 931 678', note: 'Complain to your bank first.' },
      { who: 'Emergency: danger to life', tel: '000', note: 'Police, fire or ambulance' }
    ],
    after: 'You don’t have to sort this out alone. Ask someone you trust to help you work through it.'
  },

  sheet: {
    title: 'If something goes wrong',
    lead: '**Stay calm. Hang up. Call back on a number you trust.**',
    steps: [
      '**Hang up** on anyone pressuring you, even if they say they’re the bank or police.',
      '**Call your bank** on a number below or on the back of your card.',
      '**Change your email password** first, from a device you trust.',
      'If ID details were shared, call **IDCARE**.'
    ],
    numbersTitle: 'Numbers you can trust',
    neverTitle: 'Never',
    never: [
      'Never let someone who contacted you **control your phone or computer**.',
      'Never **search online** for a support number.',
      'Never **move money** to “keep it safe”. Banks never ask this.',
      'Never share a **password or code**, including backup codes.',
      'Never act on **changed bank details** without a phone check on a known number.'
    ],
    foot: 'Numbers checked {date} on each organisation’s official website. Keep this sheet at home, and a copy when travelling, away from your phone.'
  },

  freePaid: {
    title: 'Free or paid?',
    intro: '**You don’t need to pay for anything.** Every step in Safe Steps uses free tools. Here’s what paying would add, so you can decide for yourself.\n\nBe wary of anyone who calls, emails or pops up a message selling security software. That’s a common scam.',
    items: [
      { type: 'Password manager', verdict: 'Free is enough', verdictKey: 'free',
        free: '**Google Password Manager** (Android, and iPhone or computers through Chrome), or Apple’s Passwords app if you only use Apple devices.',
        paid: 'Bitwarden Premium, or Bitwarden Families for a household.',
        adds: 'Extras such as security-key sign-in, a built-in authenticator, breach reports and file storage.',
        price: 'Bitwarden Premium US$19.80 a year; Families US$47.88 a year (checked 16 December 2026). Charged in US dollars, plus tax, so the Australian amount changes with the exchange rate. [Bitwarden pricing](https://bitwarden.com/pricing/)',
        suits: 'People who want family password sharing or extra features. CHOICE says free password managers “perform quite well”. [CHOICE: password managers](https://www.choice.com.au/electronics-and-technology/internet/internet-privacy-and-safety/articles/password-managers)' },
      { type: 'Antivirus', verdict: 'Skip it', verdictKey: 'skip',
        free: 'Macs have built-in malware protection that updates automatically. Windows has **Windows Security** built in. iPhones don’t need antivirus. Keep everything updated.',
        paid: 'A security suite, for example Norton 360 Standard.',
        adds: 'Extras such as a VPN or backup.',
        price: 'Norton 360 Standard: A$104.99 for the first year, one device (checked 16 December 2026). It **renews automatically**, and the renewal price wasn’t shown. [Norton products](https://au.norton.com/products)',
        suits: 'Not needed for most people who keep their devices updated.' },
      { type: 'Identity and breach monitoring', verdict: 'Skip it', verdictKey: 'skip',
        free: '**Have I Been Pwned** lets you check whether your email appears in known breaches and sign up for alerts. **Google Password Checkup** flags leaked saved passwords. **IDCARE** gives free, government-funded help if your ID is misused.',
        paid: 'Norton Identity Advisor Plus.',
        adds: 'Ongoing monitoring and help restoring your identity.',
        price: 'A$119.99 for the first year, and a payment method is required (checked 16 December 2026). Renewal price not shown. [Norton products](https://au.norton.com/products)',
        suits: 'Most people are fine with the free options. [Have I Been Pwned](https://haveibeenpwned.com/)' },
      { type: 'Cloud backup', verdict: 'Worth considering', verdictKey: 'consider',
        free: 'iCloud includes 5 GB free. Google accounts also include some free storage.',
        paid: 'iCloud+ (or extra Google storage).',
        adds: 'Enough space to back up your whole phone, including photos, so a lost phone doesn’t mean lost photos.',
        price: 'iCloud+ in Australia: A$1.49 a month for 50 GB, A$4.49 for 200 GB, A$14.99 for 2 TB (checked 16 December 2026). [Apple: iCloud+ plans and pricing](https://support.apple.com/en-au/108047)',
        suits: 'Anyone whose phone says backup storage is full.' },
      { type: 'VPN', verdict: 'Skip it', verdictKey: 'skip',
        free: 'Not needed for the steps in Safe Steps or for everyday use at home.',
        paid: 'Various VPN services. Some have a free plan.',
        adds: 'Hides your traffic from others on public Wi-Fi.',
        price: 'We couldn’t confirm a current Australian price on an official page, so none is shown.',
        suits: 'Possibly frequent travellers who use public Wi-Fi a lot.' },
      { type: 'Physical security key', verdict: 'Worth considering', verdictKey: 'consider',
        free: 'Your phone already works as your second step (Google prompts, Apple trusted devices), and passkeys are free.',
        paid: 'A hardware key, such as a YubiKey.',
        adds: 'The strongest protection against fake login pages. But if you lose it you can be locked out, so you need **two keys**, set up carefully.',
        price: 'YubiKey Security Key Series US$31.90; YubiKey 5 Series US$63.80, shown including GST on the Yubico store in US dollars (checked 16 December 2026). [Yubico store](https://www.yubico.com/au/store/)',
        suits: 'Confident users protecting important work accounts. Fine to skip.' }
    ],
    trialsTitle: 'Free trials and automatic renewal',
    trials: '**Many subscriptions start with a free trial or a cheap first year, then renew automatically at a higher price** unless you cancel.\n\n- Put the trial end date in your calendar when you sign up.\n- Check the renewal price, not just the first-year price.\n- Cancel through your App Store or Google Play subscriptions, or on the company’s own website, typed in yourself.\n\nYou don’t need any of these to finish Safe Steps.'
  }
};
