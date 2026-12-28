// shrinks the picture so it fits inside a Firestore document
export function resizeImage(file, max = 320) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const largest = img.width > img.height ? img.width : img.height;
const ratio = max / largest;
const scale = ratio < 1 ? ratio : 1;
        const canvas = document.createElement("canvas");
        function roundNumber(num) {
  const whole = num - (num % 1);
  return num % 1 >= 0.5 ? whole + 1 : whole;
}

canvas.width = roundNumber(img.width * scale);
canvas.height = roundNumber(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}