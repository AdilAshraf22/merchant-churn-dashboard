const merchants = [
{
merchantId:"M001",
name:"Alpha Retail",
signupDate:"2023-01-15",
planType:"Premium",
monthlyRevenue:[12000,11000,8500],
supportTickets:8,
daysSinceLastLogin:3,
failedPayments:0,
renewalDate:"2026-08-10"
},
{
merchantId:"M002",
name:"Fresh Mart",
signupDate:"2022-09-12",
planType:"Standard",
monthlyRevenue:[7000,7100,7050],
supportTickets:1,
daysSinceLastLogin:45,
failedPayments:0,
renewalDate:"2026-12-20"
},
{
merchantId:"M003",
name:"Urban Fashion",
signupDate:"2021-06-18",
planType:"Premium",
monthlyRevenue:[25000,22000,18000],
supportTickets:2,
daysSinceLastLogin:7,
failedPayments:2,
renewalDate:"2026-10-05"
},
{
merchantId:"M004",
name:"Cafe Delight",
signupDate:"2024-03-11",
planType:"Basic",
monthlyRevenue:[3500,3300,3200],
supportTickets:12,
daysSinceLastLogin:2,
failedPayments:0,
renewalDate:"2026-09-01"
},
{
merchantId:"M005",
name:"Tech World",
signupDate:"2020-11-25",
planType:"Enterprise",
monthlyRevenue:[52000,51000,50500],
supportTickets:0,
daysSinceLastLogin:1,
failedPayments:0,
renewalDate:"2027-02-01"
},
{
merchantId:"M006",
name:"Green Grocers",
signupDate:"2022-08-08",
planType:"Standard",
monthlyRevenue:[9000,6500,4200],
supportTickets:6,
daysSinceLastLogin:62,
failedPayments:1,
renewalDate:"2026-07-30"
},
{
merchantId:"M007",
name:"Pet Paradise",
signupDate:"2023-10-01",
planType:"Premium",
monthlyRevenue:[15000,15000,15000],
supportTickets:0,
daysSinceLastLogin:5,
failedPayments:0,
renewalDate:"2026-11-18"
},
{
merchantId:"M008",
name:"Book Haven",
signupDate:"2021-12-12",
planType:"Basic",
monthlyRevenue:[5000,4800,3100],
supportTickets:9,
daysSinceLastLogin:78,
failedPayments:3,
renewalDate:"2026-07-25"
},
{
merchantId:"M009",
name:"Fitness Hub",
signupDate:"2024-01-17",
planType:"Standard",
monthlyRevenue:[8200,8100,8000],
supportTickets:2,
daysSinceLastLogin:95,
failedPayments:0,
renewalDate:"2026-08-02"
},
{
merchantId:"M010",
name:"Smart Electronics",
signupDate:"2020-05-09",
planType:"Enterprise",
monthlyRevenue:[45000,42000,38000],
supportTickets:14,
daysSinceLastLogin:18,
failedPayments:0,
renewalDate:"2026-07-28"
},
{
merchantId:"M011",
name:"Ocean Foods",
signupDate:"2023-04-04",
planType:"Premium",
monthlyRevenue:[17000,17100,17050],
supportTickets:3,
daysSinceLastLogin:14,
failedPayments:1,
renewalDate:"2026-10-15"
},
{
merchantId:"M012",
name:"Daily Needs",
signupDate:"2022-02-21",
planType:"Basic",
monthlyRevenue:[4000,3900,3800],
supportTickets:1,
daysSinceLastLogin:130,
failedPayments:0,
renewalDate:"2026-07-22"
},

// Edge case
{
merchantId:"M013",
name:"QuickStart Cafe",
signupDate:"2026-07-01",
planType:"Basic",
monthlyRevenue:[2200],
supportTickets:0,
daysSinceLastLogin:3,
failedPayments:0,
renewalDate:"2027-07-01"
},

// Edge case
{
merchantId:"M014",
name:"Startup Shop",
signupDate:"2026-07-10",
planType:"Standard",
monthlyRevenue:null,
supportTickets:0,
daysSinceLastLogin:2,
failedPayments:0,
renewalDate:"2027-07-10"
}
];

function daysUntilRenewal(date){

    return Math.ceil(
        (new Date(date)-new Date())/
        (1000*60*60*24)
    );

}

function calculateRisk(m){

    let score=0;

    const revenue=Array.isArray(m.monthlyRevenue)
        ? m.monthlyRevenue
        : [];

    const revenueDrop=
        revenue.length>=3 &&
        revenue[0]>revenue[1] &&
        revenue[1]>revenue[2];

    if(revenueDrop)
        score+=2;

    if(m.supportTickets>5)
        score+=2;

    if(m.daysSinceLastLogin>30)
        score+=2;

    if(m.failedPayments>0)
        score+=3;

    if(
        daysUntilRenewal(m.renewalDate)<=30 &&
        m.daysSinceLastLogin>30
    ){
        score+=3;
    }

    let level="Low";

    if(score>=6)
        level="High";
    else if(score>=3)
        level="Medium";

    return{
        score,
        level,
        revenueDrop
    };

}

function getRecommendation(m,risk){

    if(m.failedPayments>0)
        return "Billing team follows up";

    if(m.supportTickets>5)
        return "Escalate to Support Manager";

    if(
        daysUntilRenewal(m.renewalDate)<=30 &&
        m.daysSinceLastLogin>30
    ){
        return "Account Manager calls them";
    }

    if(m.daysSinceLastLogin>30)
        return "Send re-engagement email";

    if(risk.revenueDrop)
        return "Customer Success reviews declining usage";

    return "Healthy - monitor";

}

const tbody=document.querySelector("#merchantTable tbody");

merchants.forEach(m=>{

    const risk=calculateRisk(m);

    const recommendation=getRecommendation(m,risk);

    const row=document.createElement("tr");

    row.innerHTML=`
        <td>${m.merchantId}</td>
        <td>${m.name}</td>
        <td>${m.planType}</td>
        <td>${risk.score}</td>
        <td class="${risk.level.toLowerCase()}">${risk.level}</td>
        <td>${recommendation}</td>
    `;

    tbody.appendChild(row);

});