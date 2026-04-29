let classifier = null;

// ✅ Load model
async function loadModel() {
  classifier = await ml5.imageClassifier(
    "https://teachablemachine.withgoogle.com/models/TBKPQwa7E/"
  );
  console.log("✅ Model Loaded");
}
loadModel();

// ✅ Upload
function handleFileUpload(event) {
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      const image = document.getElementById("previewImage");
      const uploadBox = document.getElementById("uploadBox");
      const changeBtn = document.getElementById("changeBtn");

      image.src = e.target.result;
      image.style.display = "block";

      // 🔥 hide upload box
      uploadBox.style.display = "none";

      // show change button
      changeBtn.style.display = "block";
    };

    reader.readAsDataURL(file);
  }
}

// ✅ Reset image
function resetImage() {
  const image = document.getElementById("previewImage");
  const uploadBox = document.getElementById("uploadBox");
  const changeBtn = document.getElementById("changeBtn");

  image.style.display = "none";
  image.src = "";

  uploadBox.style.display = "block";
  changeBtn.style.display = "none";

  document.getElementById("resultText").innerHTML = "";
}

// ✅ Classify
function handleClassify() {
  const image = document.getElementById("previewImage");

  if (!classifier) {
    alert("Model loading... please wait");
    return;
  }

  if (!image.src) {
    alert("Upload image first!");
    return;
  }

  document.getElementById("resultText").innerHTML = "Classifying...";

  classifier.classify(image).then(results => {
    let label = results[0].label;
    let confidence = (results[0].confidence * 100).toFixed(2);

    document.getElementById("resultText").innerHTML =
      `${label} <br> Confidence: ${confidence}%`;
  }).catch(err => {
    console.error(err);
  });
}