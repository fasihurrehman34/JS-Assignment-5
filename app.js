
function q1() {
    
    var arrays = [ [] , [] ]

    document.write("<h2>Empty Multidimensional Array.</h2>")
    document.write('Arrays of arrays = [ [  ] ]')

}


function q2() {

    var matrix = [ [0, 1, 2, 3] , [1, 0, 1, 2] , [2, 1, 0, 1] ]

    document.write("<h2>Matrix Array</h2>")
    document.write(matrix[0].join(", ") + "<br>" + matrix[1].join(", ") + "<br>" + matrix[2].join(", "))

}


function q3() {

    var Counting = ""

    for (var i = 1; i <= 10; i++){
        Counting += i + ", "
    }

    document.write("<h2>Counting</h2>")
    document.write(Counting)

}

function q4() {
    var numberOfMultiplication = +prompt("Enter a number to show its multiplication table?");
    var lengthOfMultiplication = +prompt("Enter length of multiplication table");

    document.write("<h2>Multiplication of " + numberOfMultiplication + "</h2>")
    document.write("<h2>Length: " + lengthOfMultiplication + "</h2>")

    for (var i = 1; i <= lengthOfMultiplication; i++){ 
        document.write(numberOfMultiplication + " x " + i + " = " + (numberOfMultiplication*i) + "<br>")
    }
}

function q5() {
    var fruits = ["Apple" , "Banana" , "Mango" , "Orange" , "Strawberry"]

    document.write("<h2>Fruits loop</h2>")
    document.write(fruits.join("<br>"))
    
    var fruitsName = ""
    for (var i = 0; i < fruits.length; i++){
        fruitsName += "Element at index " + i + " is " + fruits[i] + "<br>"
    }
    document.write( "<br><br>" + fruitsName)
    
}

function q6() {

    var Counting = [1 , 2 , 3 , 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
    var ReverseCounting = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
    var Even = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
    var odd = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
    var Series = [2 , 4 , 6 , 8 , 10 , 12 , 14 , 16 , 18 , 20 + "K"]

    document.write("<h2>Counting: </h2>")
    document.write(Counting.join(" , ") )
    document.write("<br><br><br>" + "<h2>Reverse Counting: </h2>")
    document.write(ReverseCounting.join(" , ") )
    document.write("<br><br><br>" + "<h2>Even: </h2>")
    document.write(Even.join(" , ") )
    document.write("<br><br><br>" + "<h2>Odd: </h2>")
    document.write(odd.join(" , ") )
    document.write("<br><br><br>" + "<h2>Series: </h2>")
    document.write(Series.join("K , ") )

}

function q7() {
    var bakeryItem = ["cake" , "apple pie" , "cookie" , "chips" , "patties"]
    var question = prompt("Welcome to XYZ Bakery. What do you want to order sir/ma'am?");
    question = question.toLowerCase();

    var found = false;
    let index;

    for(var i = 0; i <= bakeryItem.length;i++){
        if(bakeryItem===question){
            found = true;
            index = i;
            break;
        }
    }

    if(found){
        alert(question + " available at index " + index + " in our bakery.")
    }
    else{
        alert("We are sorry " + question + " is not Available")
    }

}

function q8() {
    var num  = [24, 53, 78, 91, 12]
    var largest = num[0]

    for (var i = 0; i <= num.length; i++){
        if (largest < num[i]){
            largest = num[i]
        }
    }

    document.write("Arrays : " + num + "<br>")
    document.write("Largest Number : " + largest);
}

function q9() {
    var num  = [24, 53, 78, 91, 12]
    var smallest = num[0]

    for (var i = 0; i <= num.length; i++){
        if (smallest< num[i]){
         smallest = num[i]
        }
    }

    document.write("Arrays : " + num + "<br>")
    document.write("Smallest Number : " + smallest);    
}

function q10() {
    document.write("<h2>Multiple Of 5   </h2>")

    var number = []

    for (var i = 5; i <= 100; i += 5){
        number.push(i)
    }

    document.write(number.join("  "))
}
