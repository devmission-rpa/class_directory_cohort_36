async function getGalleryData() {
  const response = await fetch(
    "https://api.airtable.com/v0/appv4wH8WT59Z9uXb/Staff%20Responses",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer  patrZT0QjKVF36q8N.ab2a72cf952018ed360b2d4dff85bdc608f97a5736299c45464efe504c03c1ad",
      },
    },
  );

  const data = await response.json();
  console.log(data);
  // Fetching images 
  let pictureFrames = document.getElementsByClassName("gallery");
  let counter = 0;

  data.records.forEach((rec) => {
    pictureFrames[counter].children[0].children[0].src = `${rec.fields["In The Classroom"][0].url}`;
    pictureFrames[counter].children[1].children[0].src = `${rec.fields["Out The Classroom"][0].url}`;
    pictureFrames[counter].children[2].children[0].src = `${rec.fields["Teamwork"][0].url}`;
    pictureFrames[counter].children[3].children[0].src = `${rec.fields["Projects"][0].url}`;
    counter++;
  });
}

getGalleryData();