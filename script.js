var rect = document.querySelector(".center");

rect.addEventListener("mousemove", function(details){
   //console.log(rect.getBoundingClientRect());
   var reactBoxlocation = rect.getBoundingClientRect();
   //console.log(reactBoxlocation.width)
   var insidereactval = details.clientX - reactBoxlocation.left;
   //var insidereactvalright = details.clientX.reactBoxlocation.right;
   //console.log(insidereactvalright);

   if(insidereactval < reactBoxlocation.width/2){
    var redColour = gsap.utils.mapRange(0, reactBoxlocation.width/2, 255,0, insidereactval);
    //

    gsap.to(rect,{
        backgroundColor:`rgb(${redColour},0,0)`,
        ease :Power4,

    })


   }
   else{
    var blueColour = gsap.utils.mapRange(reactBoxlocation.width/2, reactBoxlocation.width,0,255,insidereactval );

    gsap.to(rect,{
        backgroundColor : `rgb(0 , 0, ${blueColour})`,
        ease :Power4,})
   }
});

rect.addEventListener("mouseleave", function(){
    gsap.to(rect,{
        backgroundColor : "White",
    });
})