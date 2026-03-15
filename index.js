// const heart_icon = document.querySelectorAll(".heart-icon");
// // console.log(heart_icon)
// heart_icon.forEach(icon => {
//     icon.addEventListener("click", function () {
//         const headerText = document.getElementById("headerText")
//         const headerValue = Number(headerText.innerText)
//         const value = headerValue + 1;
//         headerText.innerText = value
//     })
// })


// document.querySelector(".left-container").addEventListener("click",function(e){
//     if(e.target.className.includes("copy-btn")){
//         const headerCopy = document.getElementById("headerCopy")
//         const headerCopyValue = Number(headerCopy.innerText);
//         const copyBtnDigit = e.target.parentNode.parentNode.parentNode.childNodes[3].childNodes[3].childNodes[1].innerText
//         alert(`Number Copied: ${copyBtnDigit}`)
//         const headerValue = headerCopyValue + 1;
//         headerCopy.innerText = headerValue


//     }
// })

document.querySelector(".clear-btn").addEventListener("click", function (e) {
    const clearBtn = e.target.closest(".clear-btn")
    const rightLower = document.getElementById("rightLowerContainer");

    rightLower.innerHTML = "";

});

document.querySelector(".left-container").addEventListener("click", function (e) {

    const button = e.target.closest(".copy-btn");
    const callBtn = e.target.closest(".call-btn");
    const heart_icon = e.target.closest(".heart-icon");
    // const clearBtn = e.target.closest(".clear-btn")
    if (button) {
        const headerCopy = document.getElementById("headerCopy");
        const headerCopyValue = Number(headerCopy.innerText);

        const copyBtnDigit = button.parentNode.parentNode.parentNode
            .childNodes[3].childNodes[3].childNodes[1].innerText;

        navigator.clipboard.writeText(copyBtnDigit);
        alert(`Number Copied: ${copyBtnDigit}`);
        headerCopy.innerText = headerCopyValue + 1;
    }

    if (callBtn) {
        const headerCoin = document.getElementById("headerCoin");
        const headerCoinValue = Number(headerCoin.innerText);
        const now = new Date();
        const time = now.toLocaleTimeString();
        if (headerCoinValue >= 20) {

            const callBtnTitle = callBtn.parentNode.parentNode.parentNode
                .childNodes[3].childNodes[1].childNodes[1].innerText
            console.log(callBtnTitle)

            const callBtnDigit = callBtn.parentNode.parentNode.parentNode
                .childNodes[3].childNodes[3].childNodes[1].innerText;
            console.log(callBtnDigit)

            alert(`Calling: ${callBtnTitle} ${callBtnDigit}`)
            headerCoin.innerText = headerCoinValue - 20;
            const rightLower = document.getElementById("rightLowerContainer")
            const newCart = document.createElement("div")
            newCart.innerHTML = `<div class="right-lower bg-[#fafafa] text-white p-4 flex justify-between rounded-lg mt-4">
                <div class="div1">
                    <p class="text-black font-bold w-[215px]">${callBtnTitle}</p>
                    <p class="text-[#5C5C5C]">${callBtnDigit}</p>
                </div>
                <div class="div2">
                    <p class="text-black">${time}</p>
                </div>
            </div>`

            rightLower.append(newCart)
        }
        else {
            alert(`you have no coins left`)
        }
    }

    if(heart_icon){
        const headerText = document.getElementById("headerText")
        const headerValue = Number(headerText.innerText)
        const value = headerValue + 1;
        headerText.innerText = value
    }


});
