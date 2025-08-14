let amountToBePaid = () => {
    let amountBox = document.querySelector("#amount");
    if (courseBox.value === "javafullstack") {
        amountBox.value = 35000;
    }
    else if(courseBox.value === "pythonfullstack") {
        amountBox.value = 17000;
    }
    else if(courseBox.value === "testing") {
        amountBox.value = 12000;
    }
    else if(courseBox.value === "datascience") {
        amountBox.value = 48000;
    }
    else if(courseBox.value === "dataanalytics") {
        amountBox.value = 30000;
    }
    else{
        amountBox.value = 0;
    }
}
let courseBox = document.querySelector('#course');
courseBox.addEventListener("change", function () {
    amountToBePaid();
});