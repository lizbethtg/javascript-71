/**Prompt:
 * ?1. Hay que asignar su uso a una variable para luego poder usar el valor que ingresó el usuario 
 * ? 1.2 Usar el valor inmediatamente 
 * *Importante:
 * *1.No se recomienda su uso en aplicaciones en producción (que ya está en uso).
 * *2. Bloquea el código (el código que esté debajo de donde escribimos el uso de prompt no se va a ejecutar, hasta que el usuario ingrese algo).
 * *3. No se puede personalizar.
 * *4. Todo lo que ingresa mediante prompt siempre es un String 
 * todo: Nota:
* ? \n es un caracter que nos inserta un salto de línea
 * TODO: 
  */
 const edad = prompt("Ingresa tu edad",15); //Prompt es para dar instrucciones, se le puede dar un valor por defecto en este caso 15
console.log(edad);
const name = prompt ("Ingresa tu nombre"); 
//console.log(name);
console.log("Hola soy " + name + " y tengo " + edad + " años ");
alert("Hola soy " + name + " y tengo " + edad + " años ") /*Tampoco puede personalizarse y bloquea el código, es para mostrar un mensaje*/
const pelicula = prompt ("Ingresa tu serie favorita");
const personaje = prompt ("Ingresa tu personaje favorito de la serie");
const favorito = prompt ("¿Por qué es tu favorito?");
console.log("Mi serie favorita es "  + pelicula + "\n" + "Es mi favorita porque es muy entretenida y mi personaje favorito es " + personaje + "\n" +"¿por qué? " + favorito );

/**CONDICIONALES */