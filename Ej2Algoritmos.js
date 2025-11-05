/*2 - El factorial de un entero positivo n, que se define en principio como el producto de
todos los números enteros positivos desde 1 (es decir, los números naturales) hasta n. Por
ejemplo:
5! = 1 x 2 x 3 x 4 x 5 = 120
Escribir una función que calcule el Factorial de N.
a - imperativa b - funcional
Resolver con Javascript.*/

function factorialImperativo(numero){
    if (numero<0) {
        throw new Error("El factorial solo esta definido para numeros positivos");
    }
    let factorial = 1;
    for (let i=2; i<=numero; i++) {
        factorial*=i;
    }
    return factorial;
}

function factorialFuncional(numero){
    if (numero<0) {
        throw new Error("El factorial solo esta definido para numeros positivos");
    }
    if (numero==1 || numero==0) {
       return 1;
    } else {
        return numero*factorialFuncional(numero-1);
    }
}
