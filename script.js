var arr = [
    {dp:"https://assets.vogue.in/photos/67ce902f46c728b63d8eb6c7/2:3/w_3328,h_4992,c_limit/KeerthanaKunnath.jpg",
        story:"https://img.freepik.com/free-photo/beauty-portrait-female-face_93675-132045.jpg?semt=ais_hybrid&w=740&q=80" },
   {dp:"https://img.freepik.com/free-photo/smiling-portrait-business-woman-beautiful_1303-2288.jpg?semt=ais_hybrid&w=740&q=80",
        story:"https://iso.500px.com/wp-content/uploads/2014/07/light.jpg" },
        {dp:"https://i.pinimg.com/736x/06/9e/00/069e008833a8f421133121e49a5b493a.jpg",
        story:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsmL82_tqEFUXyGZLELfXCcfmZ4_re8BHd3Q&s" },
         {dp:"https://5.imimg.com/data5/SELLER/Default/2022/4/FP/TR/RR/52265291/portrait-photo-500x500.jpeg",
        story:"https://i.ytimg.com/vi/q3E5peFHV-s/mqdefault.jpg" },
        {dp:"https://5.imimg.com/data5/SELLER/Default/2022/4/FP/TR/RR/52265291/portrait-photo-500x500.jpeg",
        story:"https://i.ytimg.com/vi/q3E5peFHV-s/mqdefault.jpg" },
        {dp:"https://5.imimg.com/data5/SELLER/Default/2022/4/FP/TR/RR/52265291/portrait-photo-500x500.jpeg",
        story:"https://i.ytimg.com/vi/q3E5peFHV-s/mqdefault.jpg" },
]

var clutter = ""
arr.forEach(function(elem,idx){
clutter += ` <div class="story">
            <img id="${idx}" src="${elem.dp}" alt="">
        </div>`
}) 
var storiyan = document.querySelector("#storiyan")
storiyan.innerHTML = clutter
storiyan.addEventListener("click",function(dets){
document.querySelector("#fullscreen").style.display = "block"
document.querySelector("#fullscreen").style.backgroundImage = `url(${arr[dets.target.id].story})`

setTimeout(function(){
    document.querySelector("#fullscreen").style.display = "none"
},1000)


});