/** *VARIABLES*
 * *EN JavaScript hay 3 formas de declarar variables.
 * !Existe una forma que ya no se recomienda su uso
 * !var --tiene un contexto global lo que hace que puede existir algo llamado coliciones, rompe la aplicación.
 * *Al proceso de crear una variable y darle un valor se le llama asignación.
 * *A las variables que pueden ser reasignadas (pueden cambiar en un futuro el valor que tienen) se declaran:
 * ?let nombreVariable= valor;
 * *El operador = se conoce como operador de asignación.
 * *camelCase minúscula-Mayúscula
 * *Una vez creada una variable podemos usarla en otros lugares del código utilizando su nombre, las variables al ser utilizadas no van entre "comillas"
 * ?Las variables que no pueden ser reasignadas (su valor no puede cambiar) se declaran: 
 * ? const nombreVariable = valor;
 * 
 * !Nota:
 * !Palabras reservadas: Son palabras que utiliza el lenguaje de programación y si intentamos usarlas en otros lados pueden generar errores.
 */

let nombre = "Lizbeth"; //tipo String (texto o carácter entre comillas) /** El punto y coma es opcional pero en Java es obligatorio. Esta es una variable*/
let name = "Axel";
console.log (nombre); /** Para escribir algo se utiliza console.log, cuando se escribe nombre aparece "Lizbeth"*/
console.log (name);
const birthYear = 1999; // Tipo número (cualquier número entero o decimales)
console.log(birthYear)

/**Reasignando una variable (cambiando el valor que tiene)
 * *Cuando reasignamos una variable ya creada
 * !Ya no es necesario poner let
 * !No podemos reasignar el valor de tipo constante. Es inmutable.
*/
nombre = "Dieter";
console.log (nombre);
/**Concatenar:
 * *Nos permite pegar el valor de una variable a un texto
 */
console.log("Hola soy" + nombre + "y estoy en gen con" + name +"nací en el año" + birthYear) /**Aquí no hay espacios entre palabras  */
console.log("Hola soy "+
     nombre + 
     " y estoy en gen con " +
     name +
     " nací en el año " +
      birthYear); /**Aquí hay espacios entre palabras, solo hay que poner un espacio antes y después de la variable */










