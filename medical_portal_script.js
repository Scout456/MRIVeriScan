  
const availableKeywords = ['ADVISA', 'A3SR01', 'ADVISA SR', 'ADVISA DR', 'A2DR01','ENSURA','EN1DR01','EN1SR01','AZURE XT DR','W1DR01','AZURE','W1SR01','W3SR01','W3DR01','PERCUFLEX PLUS','MEDTRONIC EVOLUT FX TAVR',];

const resultsBox = document.querySelector(".search-results");
const inputBox = document.getElementById("implantSearch");

inputBox.addEventListener("keyup", () => {
  const input = inputBox.value.toLowerCase();
  const result = input.length
    ? availableKeywords.filter(keyword => keyword.toLowerCase().includes(input))
    : [];

  display(result);

  if (!result.length) {
    resultsBox.innerHTML = '';
  }
});

function display(result) {
  const content = result.map(list => `<li>${list.toLowerCase()}</li>`).join('');
  resultsBox.innerHTML = `<ul>${content}</ul>`;
}

resultsBox.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    selectInput(event.target);
  }
});



function openNav(){
   var nav = document.getElementById('myNav');
   if(window.innerWidth > 700){
      nav.style.width="40%";
   }else{
      window.innerWidth < 700;
      nav.style.width="80%";
   }
}

window.addEventListener('onclick', openNav);
  


/* Close when someone clicks on the "x" symbol inside the overlay */
function closeNav() {
  document.getElementById("myNav").style.width = "0%";
}


function selectInput(list) {
  inputBox.value = list.textContent;
  resultsBox.innerHTML = '';
}

const implantMapping = {
   //Medtronic pacemakers
  'ADVISA SR': 'https://www.medtronic.com/content/dam/emanuals/crdm/CONTRIB_235435.pdf',
  'A3SR01': 'https://www.medtronic.com/content/dam/emanuals/crdm/CONTRIB_235435.pdf',
  'ADVISA': 'https://www.medtronic.com/content/dam/emanuals/crdm/CONTRIB_235435.pdf',
  'ADVISA DR': 'https://www.medtronic.com/content/dam/emanuals/crdm/CONTRIB_235435.pdf',
  'A2DR01': 'https://www.medtronic.com/content/dam/emanuals/crdm/CONTRIB_235435.pdf',

   //Medtronic Tavr
'MEDTRONIC EVOLUT FX TAVR': '/implantCards/medtronicEvolutFxTavrCard.html', 


  

      




};

function implantLookup() {
  const pacerValue = inputBox.value.toUpperCase();
  const url = implantMapping[pacerValue];

  if (url) {
    window.open(url, '_blank');
  } else {
    alert("Something went wrong. Please try again. If that doesn't work, use the slideout/hamburger menu (UPPER LEFT CORNER OF WEBPAGE 3 Horizontal lines) for the manufacturer's website search.");
  }
}



document.getElementById('searchSubmit').onclick = () => {
  inputBox.addEventListener('keyup', (event) => {
    if (event.key === "Enter") {
       event.preventDefault();
      //document.getElementById('pacerSubmit').onclick();
      //'resultBoxId' to open in search box without clicking enter.
    }
  });
  implantLookup();
};

