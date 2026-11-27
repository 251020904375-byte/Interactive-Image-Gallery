function updateFeaturedImage(event){
  const featuredImage=document.getElementById("featured-image");
  const caption=document.getElementById("image-caption");
  const thumbnail=event.currentTarget;
  featuredImage.src=thumbnail.src;
  featuredImage.alt=thumbnail.alt;
  caption.textContent=thumbnail.dataset.caption;
}

function restoreFeaturedImage(){
  const featuredImage=document.getElementById("featured-image");
  const caption=document.getElementById("image-caption");
  featuredImage.src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85";
  featuredImage.alt="Mountain peaks reflected in a calm alpine lake";
  caption.textContent="A quiet alpine lake surrounded by mountains";
}

function addTabFocus(){
  console.log("addTabFocus event fired");
  const thumbnails=document.querySelectorAll(".thumbnail");
  for(let i=0;i<thumbnails.length;i++){
    thumbnails[i].setAttribute("tabindex","0");
    console.log("Tab focus added to image "+(i+1));
  }
}

function setupGallery(){
  console.log("Gallery setup complete");
  const thumbnails=document.querySelectorAll(".thumbnail");
  for(let i=0;i<thumbnails.length;i++){
    thumbnails[i].addEventListener("mouseover",updateFeaturedImage);
    thumbnails[i].addEventListener("mouseleave",restoreFeaturedImage);
    thumbnails[i].addEventListener("focus",updateFeaturedImage);
    thumbnails[i].addEventListener("blur",restoreFeaturedImage);
  }
  addTabFocus();
}

window.addEventListener("load",setupGallery);
