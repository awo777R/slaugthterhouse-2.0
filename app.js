import java.util.Scanner;

public class FactorialRecursivo {

    // ✅ Función recursiva
    public static long factorial(int n) {
        if (n < 0) throw new IllegalArgumentException("No existe factorial para negativos");
        if (n == 0 || n == 1) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("===== FACTORIAL RECURSIVO =====");
        System.out.print("Ingresa un número: ");
        int numero = sc.nextInt();

        try {
            long resultado = factorial(numero);
            System.out.println("Factorial de " + numero + " = " + resultado);
        } catch (Exception e) {
            System.out.println("⚠ Error: " + e.getMessage());
        }

        // 📌 Explicación de funciones "predefinidas" en Java
        String texto = "geometry dash";
        System.out.println("\nFunciones predefinidas en Java:");
        System.out.println("Texto original: " + texto);
        System.out.println("En mayúsculas: " + texto.toUpperCase());
        int[] arreglo = {3,1,4,1,5};
        System.out.println("Ejemplo de arreglo en Java: {3,1,4,1,5}");

        sc.close();
    }
}
