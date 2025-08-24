let hr = document.getElementById("hr")
let min = document.getElementById("min")
let sec = document.getElementById("sec")
setInterval(()=>{let ctime = new Date();
hr.innerHTML = (ctime.getHours()<10?"0":"")+ctime.getHours()
min.innerHTML = (ctime.getMinutes()<10?"0":"")+ctime.getMinutes()
sec.innerHTML = (ctime.getSeconds()<10?"0":"")+ctime.getSeconds()
})