const maker = document.querySelector("#userName");


const girl =document.querySelector("#bname");
const btn = document.querySelector("#btn");
console.log(btn);

if (btn) {
  btn.addEventListener('click', () => {
    const gName = girl.value;
    const bName = maker.value;

    window.location.href =
      `card.html?data=${bName}&partner=${gName}`;
  });
}