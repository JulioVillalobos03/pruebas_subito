import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Problema2 {
  public static void main(String[] args) throws IOException {
    BufferedReader br = new BufferedReader(
                          new InputStreamReader(System.in));

    int t = Integer.parseInt(br.readLine().trim());
    StringTokenizer st = new StringTokenizer(br.readLine());

    double suma = 0;
    for( int i = 0; i < t; i++ ) {
      suma += Integer.parseInt(st.nextToken());
    }

    double porcentaje = suma / t;
    System.out.println(porcentaje);
  }
}