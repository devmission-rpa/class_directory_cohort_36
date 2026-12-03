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
  let rowOne = document.querySelectorAll(".inClass");
  let rowTwo = document.querySelectorAll(".outClass");
  let rowThree = document.querySelectorAll(".teams");
  let rowFour = document.querySelectorAll(".projects");
  let counter = 0;

  data.records.forEach((rec) => {

    console.log(data.records)
    rowOne[counter].src = `${rec.fields.inClassroom[0].url}`;
    rowTwo[counter].src = `${rec.fields.outClassroom[0].url}`;
    rowThree[counter].src = `${rec.fields.teamwork[0].url}`;
    rowFour[counter].src = `${rec.fields.projects[0].url}`;
    counter++;

    // rec.fields.forEach((tmp) => {
    //   if (rec.fields.Name == 'Teamwork') {
    //     rowThree[counter2].src = `${tmp}`;
    //   }
    // })

    
  });
}

getGalleryData();