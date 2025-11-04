var msg = document.getElementById("msg");

var Character = document.getElementById("Character");

var Word = document.getElementById("Word");

var Sequence = document.getElementById("Sequence");

var Paragraph = document.getElementById("Paragraph");

msg.addEventListener("input", function () {
  Character.innerHTML = msg.value.split("").length;

  Word.innerHTML = msg.value.split(" ").length;

  Sequence.innerHTML = msg.value.split(".").length - 1;

  Paragraph.innerHTML = msg.value.split("\n").length;
});
