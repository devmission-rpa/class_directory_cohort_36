async function getGalleryData() {
  const response = await fetch(
    "https://api.airtable.com/v0/appv4wH8WT59Z9uXb/flickr%20images",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patrZT0QjKVF36q8N.ab2a72cf952018ed360b2d4dff85bdc608f97a5736299c45464efe504c03c1ad",
      },
    },
  );

  const data = await response.json();
  console.log(data);
  // Fetching images 
  let catContainer = document.querySelectorAll(".title");
  let rowOne = document.getElementsByClassName("inClass");
  let rowTwo = document.getElementsByClassName("outClass");
  let rowThree = document.getElementsByClassName("teams");
  let rowFour = document.getElementsByClassName("projects");
  let counter = 0;

  data.records.forEach((rec) => {
    console.log(rec.fields.Name);
    console.log(catContainer)
    catContainer[counter].textContent = `${rec.fields.Name}`;
    // rec.fields.forEach((tmp) => {

    // })

    // rowOne[counter].src = `${rec.fields.filterByFormula={Name}='In The Classroom'[0].url}`;
    // rowTwo[counter].src = `${rec.fields.filterByFormula={Name}='Out The Classroom'[0].url}`;
    // rowThree[counter].src = `${rec.fields.filterByFormula={Name}='Teamwork'[0].url}`;
    // rowFour[counter].src = `${rec.fields.filterByFormula={Name}='Projects'[0].url}`;
    counter++;
  });
}

getGalleryData();