function show(id){
 document.querySelectorAll('.tab').forEach(t=>t.classList.add('hidden'));
 document.getElementById(id).classList.remove('hidden');
}

function toggleDark(){
 document.body.classList.toggle("dark");
}

password.oninput=()=>{
 let s=0,v=password.value;
 if(v.length>=8)s++;
 if(/[A-Z]/.test(v))s++;
 if(/[0-9]/.test(v))s++;
 passResult.textContent=s<=1?"Weak":"Strong";
};

function genPass(){
 genpass.textContent=Math.random().toString(36).slice(-10)+"@A1";
}

function phish(c){
 phishResult.textContent=c?"❌ Phishing":"✅ Safe";
}

function show2FA(){
 twofa.textContent="2FA adds OTP protection even if password leaks.";
}

function securityTips(){
 tips.textContent="Use strong passwords, 2FA, updates, avoid public WiFi.";
}

function calcEngagement(){
 engagement.textContent=((likes.value/followers.value)*100).toFixed(2)+"%";
}

function privacy(){
 privacy.textContent="Privacy Score: "+(100-apps.value*5)+"/100";
}

function generateReport(){
 report.textContent=`Title: ${vuln.value}
Severity: Medium
Impact: Data Exposure
Fix: Validate inputs`;
}

function terminal(){
 terminal.textContent=`Scanning...
Checking ports...
No critical issues found ✔️`;
}

/* REAL OSINT */
function userOSINT(){
 let u=osintUser.value;
 window.open(`https://www.google.com/search?q="${u}"`);
 window.open(`https://github.com/${u}`);
 window.open(`https://instagram.com/${u}`);
 window.open(`https://twitter.com/${u}`);
 window.open(`https://reddit.com/user/${u}`);
}

function emailOSINT(){
 let e=osintEmail.value;
 window.open(`https://www.google.com/search?q="${e}"`);
 window.open(`https://haveibeenpwned.com/`);
 window.open(`https://en.gravatar.com/site/check/${e}`);
}

function domainOSINT(){
 let d=osintDomain.value;
 window.open(`https://who.is/whois/${d}`);
 window.open(`https://dnsdumpster.com/`);
 window.open(`https://web.archive.org/cite/${d}`);
}

function imageOSINT(){
 let img=osintImage.value;
 window.open(`https://images.google.com/searchbyimage?image_url=${img}`);
 window.open(`https://yandex.com/images/search?rpt=imageview&url=${img}`);
}

function ipOSINT(){
 let ip=osintIP.value;
 window.open(`https://ipinfo.io/${ip}`);
 window.open(`https://bgp.he.net/ip/${ip}`);
}

function workflow(){
 workflow.textContent=`OSINT FLOW:
1. Define target
2. Collect usernames/emails
3. Google dorks
4. Social correlation
5. Image reverse
6. Domain/IP intel
7. Verify sources
8. Document legally`;
}
