/**CONDICIONALES
 * *Serie de condiciones para que algo suceda
 * *En programación para el manejo de estas condiciones tenemos
 * todo:El bloque if else 
 * todo: el bloque if pregunta por una condición en caso de que esta condición sea verdadera ejecuta un    bloque de código, en caso de falso no ejecuta nada.
 * todo: el bloque else maneja la ejecución de código en caso negativo.
 * 
 * ?Lo que se coloca dentro del if, debe ser algo que genere un valor True o False (tipo de dato boolean)
 * 
 */
/**Convertir de texto a numero
 * !Importante
 * !Si se trata de convertir algo que no es un número como resultado obtendremos NaN (Not a Number)
 */
const birthYear = Number(prompt("Ingresa tu año de nacimiento")); //**para convertir un valor de otro tipo en número se utiliza Number */
let age = 2026 - birthYear;
console.log ( "Tu edad es " + age + " años")

/**
 * todo: Operadores Lógicos
 * todo: Sirven para hacer operaciones cuyo resultado es Verdadero o Falso
 * *== es el símbolo de igualdad en programación.
 * *Mayor que >
 * *2>1 == Verdadero.
 * *1>2 == Falso.
 * *0>0 == Falso.
 * 
 * *Menor que < 
 * *2 < 1 == Falso.
 * *3 < 5 == Verdadero.
 * *2 < 2 == Falso.
 * 
 * *Comparador de igualdad ==
 * *2 == 2 == Verdadero.
 * *3 == 1 == Falso.
 * 
 * *Mayor o igual que >=
 * * 2 >= 2 == Verdadero.
 * * 2 >= 1 == Verdadero.
 * * 2 >= 3 == Falso. 
 * 
 * *Menor o igual que <=
 * *4 <= 4 == Verdadero.
 * *4 <= 5 == Verdadero,
 * *7 <= 5 == Falso.
 * 
 * *Diferente de !=
 * *5 != 4 == True
 * *5 != 5 == False
 * *99 != 100 == True
 * 
 * *Negacion (not) !
 * !Verdadero == False.
 * !Falso == True.
 * !(4 <= 4) == False.
 * 
 * *AND && Es un operador que devuelve 
 * * Verdadero solo si ambos lados de la expresión son verdadero.
 * * Si un lado es falso el resultado se vuelve falso.
 * * Verdadero && Verdadero == Verdadero.
 * * Verdadero && Falso == Falso.
 * * Falso && Verdadero == Falso.
 * ?age >= 6 && age <= 12 
 * ?age 7 == Verdadero.
 * ?age 15 == Falso.
 * ?age 5 == Falso.
 * 
 * 
 * 
 * * OR || es un operador que devuelve 
 * * Falso si ambos lados de la expresión son falso
 * * Si un lado de la expresión es verdadero devuelve verdadero
 * * Verdadero || Falso == Verdadero
 * *Falso || Verdadero == Verdadero
 * * Falso || Falso == Falso 
 *? age > 20 || age < 100
 *? age 101 == Verdadero.
 *? age 18 == Verdadero.
 *? age 20 == Falso.
 */

/**
 * ?En los parentesis va la condición que se va a evaluar.
 * ?En las llaves va el código que se va a ejecutar en caso de que la condición sea true.
 * * else if: respaldo en que ninguna de esas condiciones se cumplan, nos permite evaluar más de una condición, va asociado a un if.
 */
if(age >= 18){ 
    alert ("Bienvenido eres mayor de edad ✌️"); //alert muestra un mensaje en la pantalla
} 
else if (age >= 12 && age <= 17 ){
    alert ("Eres un adolescente 🌸");
} else if (age >= 6 && age <= 11) { 
    alert("Felicidades sigues en la primaria 👌")
}
else { 
    alert ("Aún eres un bebé 🥴");
}
