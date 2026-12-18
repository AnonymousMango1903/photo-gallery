function upDate(previewPic) {
  // 1) Change the background image of #image to the hovered thumbnail's src
  document.getElementById('image').style.backgroundImage =
    "url(" + previewPic.src + ")";

  // 2) Change the text of #image to the hovered thumbnail's alt text
  document.getElementById('image').innerHTML = previewPic.alt;
}

function unDo() {
  // Reset text back to the original prompt
  document.getElementById('image').innerHTML =
    "Hover over an image below to display here.";

  // Reset background image back to empty
  document.getElementById('image').style.backgroundImage = "url('')";
}