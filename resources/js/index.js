magazines = [
    "https://flipboard.com/@thenewsdesk/the-latest-on-coronavirus-covid-19-t82no8kmz.rss",
    "https://flipboard.com/@dfletcher/india-tech-b2meqpd6z.rss",
    "https://flipboard.com/@thehindu/sportstarlive-rj3ttinvz.rss"
  ]
  function createAccordian(title, id, i){
      return `
      <div class="accordion-item" id=card${id}>
      <h2 class="accordion-header" id="heading${id}">
        <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${id}" aria-expanded="true" aria-controls="collapse${id}">
          ${(i === 0 ? "Covid-19" :title)}
        </button>
      </h2>
      <div id="collapse${id}" class="collapse show" data-parent="#accordion_id" aria-labelledby="heading${id}">
      
      </div>
    </div>
      `
  }
  
  function createCrousel(carouselId, carouselInnerId) {
    return `
      <div id="carouselControls${carouselId}" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner" id="${carouselInnerId}"></div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselControls${carouselId}" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselControls${carouselId}" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    `;
  }
  
  function createCrouselInner(id, active){
      return `
      <div class="carousel-item ${ active ? "active" : ""}" id="${id}"> </div>
      `
  }
  
  function createCard(element){
      return `
      <div class="card d-block">
      <img class="card-img-top img-fluid carousel-img" src="${element["enclosure"]["link"]}" alt="card image cap">
      <div class="card-body">
      <h5 class="card-title">${element["title"]}</h5>
      <h6 class="card-subtitle mb-2 text-muted">${element["author"]}</h6>
      <p class="card-subtitle text-secondary">${element["pubDate"]}</p>
      <p class="card-text">${element["description"]}</p>
      <a href="${element["link"]}" class="stretched-link" target="_blank">Go somewhere</a>
    </div>
      `
  }
  function random(){
      return Math.random().toString(36).substring(2,9);
  }
  
  async function addContent(){
      console.log("hello");   
      for(let i=magazines.length-1; i>=0; i--)
      {
          let response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURI(magazines[i])}&api_key=mvvmglkxumoooprsekefepwnshztpeailcjaa3eb`);
          let data = await response.json();
  
  console.log(data);
  // data = {{status: 'ok', feed: {…}, items: Array(10)} 
  // feed : {url:  title: link: author: description:..}
  // items:[{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}] }
          let accordionId = random();
          
          //append accordion 
          document.getElementById('accordion_id').innerHTML += createAccordian(data.feed.title, accordionId, i);
          if (i == 0 ) {document.getElementById(`collapse${accordionId}`).classList.add("show");}

          // createCrousel()
          let crouselId = random();
          let crouselInnerId = random();
          //append crousel
          document.getElementById(`collapse${accordionId}`).innerHTML = createCrousel(crouselId, crouselInnerId);
          let items = data.items;
          for (let j = 0; j < items.length; j++) {
            let card = createCard(items[j]);
            let innerCarouselCardId = random();
            let innerCarouselCard = createCrouselInner(innerCarouselCardId, j === 0);
            document.getElementById(crouselInnerId).innerHTML += innerCarouselCard;
            document.getElementById(innerCarouselCardId).innerHTML += card;
          }
  
  
      }
  }
  addContent();