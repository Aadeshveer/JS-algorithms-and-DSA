let price = 19.5;
let cid = [
    ['PENNY', 0.25],
    ['NICKEL', 0],
    ['DIME', 0],
    ['QUARTER', 0.25],
    ['ONE', 0],
    ['FIVE', 0],
    ['TEN', 0],
    ['TWENTY', 0],
    ['ONE HUNDRED', 0]
];

const cash = document.getElementById("cash");
const changeDue = document.getElementById("change-due");
const purchaseBtn = document.getElementById("purchase-btn");
const delta = 0.001;

purchaseBtn.onclick = run;

function run(){
    const x = parseFloat(cash.value);
    let change = x-price;
    if(x<price){
        alert("Customer does not have enough money to purchase the item");
    }
    else if(x==price){
        changeDue.innerText = "No change due - customer paid with exact cash";
    }
    else{
        if(sum(0)<change){
            changeDue.innerText = "Status: INSUFFICIENT_FUNDS";
            return;
        }
        else if(sum(0)===change){
            changeDue.innerText = "Status: CLOSED" + all();
            return;
        }
        else{
            const priceList = [
                ['ONE HUNDRED', 100],
                ['TWENTY', 20],
                ['TEN', 10],
                ['FIVE', 5],
                ['ONE', 1],
                ['QUARTER', 0.25],
                ['DIME', 0.1],
                ['NICKEL', 0.05],
                ['PENNY', 0.01],
            ]
            let str="Status: OPEN ";
            let val = 0;
            for(let i=0;i<priceList.length;i++){
                const unit = priceList[i][0];
                const value = priceList[i][1];
                const cidEntry = cid.find(entry => entry[0]===unit);
                while(change-value>-delta && cidEntry[1]-val>0){
                    val+=value;
                    change-=value;
                }
                if(val) str+=unit+": $"+val+" ";
                val = 0;
            }
            if(change>0){
                changeDue.innerText = "Status: INSUFFICIENT_FUNDS";
            }
            else{
                changeDue.innerText = str;
            }
            
        }
    }
}
function sum(num){
    let s=0;
    for(let i in cid){
        if(i>=num) s+=cid[i][1];
    }
    return s;
}
function all(){
    let s = "";
    for(let i in cid){
        if(cid[i][1]>0){
            s+=" ";
            s+=cid[i][0];
            s+=": $";
            s+=cid[i][1];
        }
    }
    return s;
}