/* Contenido de «Python Quest · Reto 3». Datos puros: el motor está en index.html.
   Tipos de reto: mc (opción múltiple), input (escribir la salida), parsons (ordenar líneas),
   bug (tocar la línea con error), fill (completar huecos), sim (minijuego), code (misión con Python real). */
window.CURSO = {
  mundos: [
    {
      id: "forja", nombre: "La Forja de Funciones", tema: "def, parámetros y return",
      sesion: "Sesión 2", color: "#ff7a2f", insignia: "arq",
      niveles: [
        {
          id: "1-1", titulo: "Recetas con nombre", meta: "Crear y llamar funciones",
          leccion: [
            { t: "Una función es una receta con nombre",
              p: "Escribir una receta no cocina nada. Para que pase algo hay que usarla: eso se llama <b>llamar</b> a la función. Cada llamada ejecuta todo su cuerpo.",
              code: `def saludar():
    print("¡Hola, Luna!")
    print("Lista para la aventura")

saludar()
saludar()`,
              out: "¡Hola, Luna!\nLista para la aventura\n¡Hola, Luna!\nLista para la aventura" },
            { t: "Las partes de una función",
              p: "<code>def</code> avisa que vas a crear una función. Luego van el <b>nombre</b>, los paréntesis y los <b>dos puntos</b>. Las líneas del cuerpo llevan <b>sangría</b> de 4 espacios: así Python sabe qué pertenece a la función.",
              code: `def rugir():
    print("¡GRRR!")

rugir()`,
              out: "¡GRRR!" },
            { t: "Definir no es lo mismo que llamar",
              p: "Este programa crea la función pero nunca la llama. Resultado: la pantalla queda vacía. Es uno de los errores más comunes.",
              code: `def bostezar():
    print("Aaaah...")`,
              out: "" }
          ],
          retos: [
            { t: "mc", q: "¿Cuántas veces aparece «¡Hola!» en pantalla?",
              code: `def saludar():
    print("¡Hola!")

saludar()
saludar()
saludar()`,
              ops: ["1", "2", "3", "4"], a: 2,
              why: "Cada <code>saludar()</code> ejecuta el cuerpo una vez: tres llamadas, tres saludos." },
            { t: "mc", q: "¿Qué palabra crea una función en Python?",
              ops: ["function", "def", "func", "crear"], a: 1,
              why: "<code>def</code> viene de <i>define</i>, «definir» en inglés." },
            { t: "mc", q: "¿Qué aparece en pantalla?",
              code: `def gritar():
    print("¡AAAH!")`,
              ops: ["¡AAAH!", "Nada", "Un error", "gritar"], a: 1,
              why: "La función se definió, pero nadie la llamó. Faltó escribir <code>gritar()</code>." },
            { t: "bug", q: "Toca la línea que tiene el error.",
              code: `def rugir()
    print("¡GRRR!")

rugir()`,
              a: 0, why: "Faltan los dos puntos <code>:</code> al final de la línea del <code>def</code>." },
            { t: "parsons", q: "Ordena el programa: el personaje da un paso a la izquierda, luego a la derecha, y baila dos veces.",
              lines: ["def bailar():", "    print(\"Paso a la izquierda\")", "    print(\"Paso a la derecha\")", "bailar()", "bailar()"],
              why: "Primero se define la función (con su cuerpo con sangría) y después se llama." },
            { t: "bug", q: "Toca la línea que tiene el error.",
              code: `def saludar():
print("Hola")

saludar()`,
              a: 1, why: "El cuerpo de la función necesita sangría de 4 espacios. Sin ella, Python no sabe que esa línea es parte de <code>saludar</code>." }
          ]
        },
        {
          id: "1-2", titulo: "Parámetros", meta: "Funciones que reciben datos",
          leccion: [
            { t: "Funciones que reciben datos",
              p: "Los <b>parámetros</b> son huecos que se llenan al llamar a la función. Así la misma función sirve para cualquier personaje.",
              code: `def atacar(nombre, poder):
    print(nombre, "usa", poder)

atacar("Luna", "rayo congelante")
atacar("Max", "bola de fuego")`,
              out: "Luna usa rayo congelante\nMax usa bola de fuego" },
            { t: "El orden importa",
              p: "El primer valor entra al primer parámetro, el segundo al segundo. Python no adivina por el nombre.",
              code: `def presentar(nombre, nivel):
    print(nombre, "está en el nivel", nivel)

presentar("Zoe", 5)`,
              out: "Zoe está en el nivel 5" }
          ],
          retos: [
            { t: "input", q: "¿Qué imprime este programa?",
              code: `def saludar(nombre):
    print("Hola", nombre)

saludar("Zoe")`,
              a: ["Hola Zoe"], why: "<code>\"Zoe\"</code> entra en el parámetro <code>nombre</code>." },
            { t: "mc", q: "¿Qué imprime este programa?",
              code: `def presentar(nombre, edad):
    print(nombre, "tiene", edad, "años")

presentar(12, "Leo")`,
              ops: ["Leo tiene 12 años", "12 tiene Leo años", "Un error", "Nada"], a: 1,
              why: "El orden manda: 12 entra en <code>nombre</code> y \"Leo\" en <code>edad</code>." },
            { t: "fill", q: "Completa el hueco para que el programa funcione.",
              code: `def curar(___):
    print("Recuperas", puntos, "de vida")

curar(20)`,
              opts: [["puntos", "vida", "print", "20"]], a: ["puntos"],
              why: "El cuerpo usa <code>puntos</code>, así que el parámetro debe llamarse igual." },
            { t: "bug", q: "Toca la línea que provoca el error.",
              code: `def saludar(nombre):
    print("Hola", nombre)

saludar()`,
              a: 3, why: "La función espera un nombre y la llamada no le da ninguno. Python responde con <code>TypeError</code>." },
            { t: "parsons", q: "Ordena el programa: muestra primero la vida de Luna y después la de Max.",
              lines: ["def mostrar_vida(nombre, vida):", "    print(nombre, \"tiene\", vida, \"de vida\")", "mostrar_vida(\"Luna\", 80)", "mostrar_vida(\"Max\", 55)"],
              why: "Definición arriba, llamadas abajo, en el orden en que quieres ver los resultados." },
            { t: "input", q: "¿Qué imprime este programa?",
              code: `def sumar(a, b):
    print(a + b)

sumar(7, 5)`,
              a: ["12"], why: "<code>a</code> vale 7, <code>b</code> vale 5 y se imprime la suma." }
          ]
        },
        {
          id: "1-3", titulo: "El poder de return", meta: "Funciones que devuelven un resultado",
          leccion: [
            { t: "print muestra, return devuelve",
              p: "<code>print</code> pone algo en pantalla y ahí se queda. <code>return</code> entrega un valor para que el programa lo guarde y lo siga usando, como una máquina que te da lo que compraste.",
              code: `def doble(n):
    return n * 2

resultado = doble(7)
print(resultado + 1)`,
              out: "15" },
            { t: "Funciones que trabajan en equipo",
              p: "El resultado de una función puede entrar a otra. Se resuelve de adentro hacia afuera: <code>doble(5)</code> da 10 y <code>suma_tres(10)</code> da 13.",
              code: `def doble(n):
    return n * 2

def suma_tres(n):
    return n + 3

print(suma_tres(doble(5)))`,
              out: "13" },
            { t: "Sin return, llega None",
              p: "Si la función solo imprime, no devuelve nada. Python llama a ese «nada» <code>None</code>. Esta trampa sale mucho en los exámenes.",
              code: `def doble(n):
    print(n * 2)

x = doble(4)
print(x)`,
              out: "8\nNone" }
          ],
          retos: [
            { t: "input", q: "¿Qué imprime este programa?",
              code: `def triple(n):
    return n * 3

print(triple(4))`,
              a: ["12"], why: "<code>triple(4)</code> devuelve 12 y <code>print</code> lo muestra." },
            { t: "mc", q: "¿Qué imprime este programa?",
              code: `def doble(n):
    return n * 2

def suma_tres(n):
    return n + 3

print(doble(suma_tres(1)))`,
              ops: ["5", "8", "7", "6"], a: 1,
              why: "De adentro hacia afuera: <code>suma_tres(1)</code> da 4 y <code>doble(4)</code> da 8." },
            { t: "mc", q: "¿Qué aparece en pantalla?",
              code: `def doble(n):
    print(n * 2)

x = doble(4)
print(x)`,
              ops: ["8 y luego 8", "8 y luego None", "Solo None", "Un error"], a: 1,
              why: "La función imprime 8, pero no tiene <code>return</code>: <code>x</code> queda en <code>None</code>." },
            { t: "fill", q: "Completa para que la función entregue la nueva vida (máximo 100).",
              code: `def curar(vida, pocion):
    nueva = vida + pocion
    if nueva > 100:
        nueva = 100
    ___ nueva`,
              opts: [["return", "print", "def", "if"]], a: ["return"],
              why: "Para entregar el valor al programa se usa <code>return</code>." },
            { t: "input", q: "¿Qué imprime este programa?",
              code: `def curar(vida, pocion):
    nueva = vida + pocion
    if nueva > 100:
        nueva = 100
    return nueva

print(curar(90, 30))`,
              a: ["100"], why: "90 + 30 = 120, pero el <code>if</code> lo baja a 100." },
            { t: "parsons", q: "Ordena: calcula el área de un rectángulo de 4 × 5 y muéstrala.",
              lines: ["def area(base, altura):", "    return base * altura", "resultado = area(4, 5)", "print(resultado)"],
              why: "Se define, se llama guardando el resultado y al final se imprime." }
          ]
        }
      ],
      misiones: [
        { id: "m1-1", q: "Escribe la función <code>triple(n)</code> que <b>devuelva</b> el triple de <code>n</code>.",
          start: `def triple(n):
    return 0  # cambia esta línea
`,
          tests: `_t(triple(4) == 12, "triple(4) debería dar 12")
_t(triple(0) == 0, "triple(0) debería dar 0")
_t(triple(-2) == -6, "triple(-2) debería dar -6")`,
          hint: "Usa <code>return n * 3</code>." },
        { id: "m1-2", q: "Arregla <code>curar(vida, pocion)</code> para que la vida que devuelve <b>nunca pase de 100</b>.",
          start: `def curar(vida, pocion):
    nueva = vida + pocion
    return nueva
`,
          tests: `_t(curar(40, 25) == 65, "curar(40, 25) debería dar 65")
_t(curar(90, 30) == 100, "curar(90, 30) debería dar 100")
_t(curar(100, 0) == 100, "curar(100, 0) debería dar 100")`,
          hint: "Antes del <code>return</code>, agrega un <code>if nueva &gt; 100:</code> que la baje a 100." },
        { id: "m1-3", q: "Escribe <code>saludo(nombre)</code> que <b>devuelva</b> el texto <code>¡Hola, Ana!</code> cuando el nombre es Ana (y así con cualquier nombre).",
          start: `def saludo(nombre):
    return ""  # cambia esta línea
`,
          tests: `_t(saludo("Ana") == "¡Hola, Ana!", 'saludo("Ana") debería dar "¡Hola, Ana!"')
_t(saludo("Max") == "¡Hola, Max!", 'saludo("Max") debería dar "¡Hola, Max!"')`,
          hint: "Puedes unir textos con <code>+</code>: <code>\"¡Hola, \" + nombre + \"!\"</code>." }
      ]
    },
    {
      id: "bosque", nombre: "El Bosque del Azar", tema: "import random y randint",
      sesion: "Sesión 4", color: "#2f9e5b", insignia: "azar",
      niveles: [
        {
          id: "2-1", titulo: "Lanzar los dados", meta: "import random y randint",
          leccion: [
            { t: "Un módulo es una caja de herramientas",
              p: "<code>import random</code> trae la caja del azar. Dentro está <code>random.randint(a, b)</code>, que da un número entero al azar entre <code>a</code> y <code>b</code>. Presiona Ejecutar varias veces.",
              code: `import random

dado = random.randint(1, 6)
print("Salió", dado)`,
              run: "dado" },
            { t: "Los dos extremos cuentan",
              p: "<code>random.randint(1, 6)</code> puede dar 1 y también 6. Nunca da 0 ni 7. Olvidar que los extremos cuentan es el error número uno con <code>randint</code>.",
              code: `import random

print(random.randint(1, 3))`,
              run: "uno-tres" }
          ],
          retos: [
            { t: "mc", q: "¿Qué números puede dar <code>random.randint(1, 6)</code>?",
              ops: ["Del 0 al 6", "Del 1 al 5", "Del 1 al 6", "Del 0 al 5"], a: 2,
              why: "Los dos extremos cuentan: 1, 2, 3, 4, 5 y 6." },
            { t: "mc", q: "¿Cuál número NUNCA puede salir de <code>random.randint(3, 7)</code>?",
              ops: ["3", "5", "7", "8"], a: 3, why: "Solo salen 3, 4, 5, 6 y 7." },
            { t: "input", q: "¿Cuántos valores distintos puede dar <code>random.randint(10, 20)</code>?",
              a: ["11"], why: "Del 10 al 20 hay 11 números, porque se cuentan los dos extremos. La trampa es responder 10." },
            { t: "bug", q: "Toca la línea donde aparece el error.",
              code: `dado = random.randint(1, 6)
print("Salió", dado)`,
              a: 0, why: "Python no conoce <code>random</code>: faltó <code>import random</code> al inicio (<code>NameError</code>)." },
            { t: "fill", q: "Completa para lanzar una moneda: 1 es águila y 2 es sol.",
              code: `import random
lado = random.randint(___, ___)`,
              opts: [["0", "1", "2", "3"], ["0", "1", "2", "3"]], a: ["1", "2"],
              why: "<code>random.randint(1, 2)</code> solo puede dar 1 o 2." },
            { t: "mc", q: "Quieres un día del mes al azar (del 1 al 31). ¿Qué línea es correcta?",
              ops: ["random.randint(0, 31)", "random.randint(1, 31)", "random.randint(1, 30)", "random.randint(31)"], a: 1,
              why: "El mínimo es 1 y el máximo 31, y ambos cuentan." }
          ]
        },
        {
          id: "2-2", titulo: "El azar decide", meta: "randint con if",
          leccion: [
            { t: "El oráculo",
              p: "Un número al azar elige qué rama del <code>if</code> se ejecuta. Así funcionan las bolas mágicas, los cofres sorpresa y los golpes críticos.",
              code: `import random

numero = random.randint(1, 4)
if numero == 1:
    print("Sí, sin duda.")
elif numero == 2:
    print("Ni lo sueñes.")
elif numero == 3:
    print("Pregunta otra vez después del recreo.")
else:
    print("Las señales dicen que tal vez.")`,
              run: "oraculo" },
            { t: "¿Qué tan seguido?",
              p: "Si <code>randint(1, 10)</code> tiene que dar exactamente 10, eso pasa en promedio 1 de cada 10 veces. Así se programa la probabilidad de un golpe crítico.",
              code: `import random

if random.randint(1, 10) == 10:
    print("¡GOLPE CRÍTICO!")
else:
    print("Golpe normal")`,
              run: "critico" }
          ],
          retos: [
            { t: "sim", game: "oraculo", q: "Hazle tres preguntas al oráculo y mira qué línea se ejecuta cada vez.",
              why: "Cada consulta saca un número nuevo, y ese número decide la rama del <code>if</code>." },
            { t: "mc", q: "En el oráculo con <code>random.randint(1, 4)</code>, ¿qué tan seguido sale cada respuesta, en promedio?",
              ops: ["1 de cada 2 veces", "1 de cada 4 veces", "Siempre la misma", "1 de cada 10 veces"], a: 1,
              why: "Hay 4 números igual de probables, uno por respuesta." },
            { t: "parsons", q: "Ordena el programa de «águila o sol».",
              lines: ["import random", "lado = random.randint(1, 2)", "if lado == 1:", "    print(\"Águila\")", "else:", "    print(\"Sol\")"],
              why: "Primero se importa, luego se elige el número y al final el <code>if</code> decide." },
            { t: "sim", game: "dado", q: "Experimento: predice y lanza 600 dados.",
              why: "Cada cara sale 1 de cada 6 veces: en 600 tiros, cerca de 100 seises. Con más tiros, el resultado se acerca más a esa proporción." },
            { t: "input", q: "¿Cuál es el daño MÁS ALTO que puede imprimir este programa?",
              code: `import random

golpe = random.randint(5, 15)
if random.randint(1, 10) == 10:
    golpe = golpe * 2
print(golpe)`,
              a: ["30"], why: "El golpe máximo es 15, y con crítico se duplica: 30." },
            { t: "mc", q: "En el mismo programa, ¿cuál es el daño MÁS BAJO posible?",
              ops: ["0", "5", "10", "1"], a: 1, why: "El mínimo de <code>randint(5, 15)</code> es 5, sin crítico." }
          ]
        },
        {
          id: "2-3", titulo: "Adivina el número", meta: "Un juego completo con while",
          leccion: [
            { t: "Un juego en 15 líneas",
              p: "La computadora piensa un número y solo dice «más alto» o «más bajo». <code>while</code> repite hasta que aciertas e <code>intentos</code> cuenta cuántas veces lo intentaste.",
              code: `import random

secreto = random.randint(1, 100)
intentos = 0
adivinado = False

while not adivinado:
    intento = int(input("Tu número (1 a 100): "))
    intentos = intentos + 1
    if intento < secreto:
        print("Más alto")
    elif intento > secreto:
        print("Más bajo")
    else:
        adivinado = True

print("¡Lo lograste en", intentos, "intentos!")` },
            { t: "La estrategia ganadora",
              p: "Empieza en 50 y parte siempre a la mitad lo que queda. Las posibilidades bajan así: 100, 50, 25, 13, 7, 4, 2, 1. Con esta estrategia nunca necesitas más de <b>7 intentos</b>." }
          ],
          retos: [
            { t: "sim", game: "adivina", q: "Juega: adivina el número secreto del 1 al 100. Hazlo en 7 intentos o menos para ganar la insignia «Estratega».",
              why: "Partir a la mitad garantiza encontrarlo en 7 intentos o menos." },
            { t: "mc", q: "¿Cuál es el mejor primer intento si el número va del 1 al 100?",
              ops: ["1", "25", "50", "100"], a: 2, why: "Con 50, la respuesta descarta la mitad de los números de un solo golpe." },
            { t: "mc", q: "Partiendo siempre a la mitad, ¿cuántos intentos necesitas como máximo del 1 al 100?",
              ops: ["5", "7", "10", "50"], a: 1, why: "100 → 50 → 25 → 13 → 7 → 4 → 2 → 1: siete pasos." },
            { t: "fill", q: "Completa la pista que da el juego.",
              code: `if intento < secreto:
    print("Más ___")`,
              opts: [["alto", "bajo", "cerca", "lejos"]], a: ["alto"],
              why: "Si tu intento es menor que el secreto, hay que subir." },
            { t: "bug", q: "Toca la línea que tiene el error.",
              code: `intento = int(input("Tu número: "))
if intento = secreto:
    print("¡Ganaste!")`,
              a: 1, why: "Para comparar se usa <code>==</code>. Un solo <code>=</code> sirve para guardar un valor (<code>SyntaxError</code>)." },
            { t: "mc", q: "¿Por qué se escribe <code>int(input(...))</code> y no solo <code>input(...)</code>?",
              ops: ["input siempre da texto y lo necesitamos como número", "Para que el número sea al azar", "Para que se imprima más rápido", "No hace falta"], a: 0,
              why: "<code>input</code> devuelve texto. <code>int</code> lo convierte en número para poder compararlo." }
          ]
        }
      ],
      misiones: [
        { id: "m2-1", q: "Escribe <code>tirar_dado()</code> que <b>devuelva</b> un número al azar del 1 al 6.",
          start: `import random

def tirar_dado():
    return 0  # cambia esta línea
`,
          tests: `_r = [tirar_dado() for _ in range(400)]
_t(all(x in [1, 2, 3, 4, 5, 6] for x in _r), "Salió un número fuera del 1 al 6")
_t(set(_r) == {1, 2, 3, 4, 5, 6}, "En 400 tiros deberían salir todas las caras del 1 al 6")`,
          hint: "<code>return random.randint(1, 6)</code>" },
        { id: "m2-2", q: "Escribe <code>moneda()</code> que <b>devuelva</b> el texto <code>\"Águila\"</code> o <code>\"Sol\"</code> al azar.",
          start: `import random

def moneda():
    return "Águila"  # siempre sale lo mismo: arréglalo
`,
          tests: `_r = [moneda() for _ in range(200)]
_t(all(x in ["Águila", "Sol"] for x in _r), 'Solo puede devolver "Águila" o "Sol"')
_t("Águila" in _r and "Sol" in _r, "En 200 tiros deberían salir las dos caras")`,
          hint: "Saca <code>random.randint(1, 2)</code> y con un <code>if</code> decide qué texto devolver." },
        { id: "m2-3", q: "Escribe <code>ataque()</code> que devuelva un daño al azar entre 5 y 15 y que, <b>1 de cada 10 veces</b>, devuelva el doble.",
          start: `import random

def ataque():
    golpe = random.randint(5, 15)
    return golpe
`,
          tests: `_r = [ataque() for _ in range(3000)]
_t(all(5 <= x <= 30 for x in _r), "El daño debe quedar entre 5 y 30")
_t(any(x > 15 for x in _r), "Nunca salió un golpe crítico (más de 15)")
_t(sum(1 for x in _r if x > 15) < 600, "Salen demasiados críticos: deberían ser 1 de cada 10")`,
          hint: "Agrega <code>if random.randint(1, 10) == 10:</code> y dentro <code>golpe = golpe * 2</code>." }
      ]
    },
    {
      id: "torre", nombre: "La Torre del Tiempo", tema: "datetime y time",
      sesion: "Sesión 6", color: "#6b5bd6", insignia: "tiempo",
      niveles: [
        {
          id: "3-1", titulo: "Fechas", meta: "date.today() y restar fechas",
          leccion: [
            { t: "La fecha de hoy",
              p: "Del módulo <code>datetime</code> traemos <code>date</code>. <code>date.today()</code> da la fecha de hoy con el formato año-mes-día.",
              code: `from datetime import date

hoy = date.today()
print(hoy)`,
              run: "hoy" },
            { t: "Crear y restar fechas",
              p: "<code>date(año, mes, día)</code> crea una fecha. Al restar dos fechas obtienes la distancia entre ellas, y <code>.days</code> la convierte en un número de días.",
              code: `from datetime import date

inicio = date(2026, 12, 1)
fin = date(2026, 12, 25)
print((fin - inicio).days)`,
              out: "24" },
            { t: "¿Qué día de la semana?",
              p: "<code>weekday()</code> da un número: 0 es lunes y 6 es domingo. La Navidad de 2026 cae en viernes.",
              code: `from datetime import date

print(date(2026, 12, 25).weekday())`,
              out: "4" }
          ],
          retos: [
            { t: "sim", game: "vida", q: "Calcula tu vida en números: días vividos, el día en que naciste y tu cumpleaños 5000.",
              why: "Restar fechas da los días vividos, y sumar 5000 días con <code>timedelta</code> da tu cumpleaños 5000." },
            { t: "input", q: "¿Qué imprime este programa?",
              code: `from datetime import date

a = date(2026, 1, 1)
b = date(2026, 1, 31)
print((b - a).days)`,
              a: ["30"], why: "Del 1 al 31 de enero hay 30 días de distancia." },
            { t: "fill", q: "Completa para obtener el número de días.",
              code: `dias = (fin - inicio).___`,
              opts: [["days", "day", "dias", "date"]], a: ["days"],
              why: "<code>.days</code>, en inglés y en plural." },
            { t: "bug", q: "Toca la línea que provoca el error.",
              code: `from datetime import date

navidad = date(2026, 25, 12)
print(navidad)`,
              a: 2, why: "El orden es año, mes, día. No existe el mes 25 (<code>ValueError</code>)." },
            { t: "mc", q: "Si <code>fecha.weekday()</code> da 0, ¿qué día es?",
              ops: ["Domingo", "Lunes", "Sábado", "No existe"], a: 1, why: "La semana de Python empieza en lunes = 0." },
            { t: "mc", q: "¿Qué hace <code>date.today()</code>?",
              ops: ["Da la fecha de hoy", "Da la hora exacta", "Cambia la fecha del iPad", "Cuenta los días del año"], a: 0,
              why: "Solo lee la fecha de hoy; no cambia nada." }
          ]
        },
        {
          id: "3-2", titulo: "Viajes en el tiempo", meta: "timedelta y cuentas regresivas",
          leccion: [
            { t: "Sumar días con timedelta",
              p: "<code>timedelta(days=7)</code> es «una distancia de 7 días». Sumada a una fecha, te lleva al futuro; restada, al pasado. Python se encarga de los cambios de mes y de año.",
              code: `from datetime import date, timedelta

hoy = date(2026, 12, 5)
en_una_semana = hoy + timedelta(days=7)
print(en_una_semana)`,
              out: "2026-12-12" },
            { t: "Cuenta regresiva",
              p: "Resta la fecha de hoy a la del evento. Si sale negativo, el evento ya pasó.",
              code: `from datetime import date

vacaciones = date(2026, 12, 18)
faltan = (vacaciones - date.today()).days
print("Faltan", faltan, "días")`,
              run: "cuenta" }
          ],
          retos: [
            { t: "mc", q: "¿Qué imprime <code>print(date(2026, 12, 25) + timedelta(days=7))</code>?",
              ops: ["2026-12-32", "2027-01-01", "2026-12-18", "Un error"], a: 1,
              why: "Python sabe que diciembre tiene 31 días y pasa al año siguiente." },
            { t: "parsons", q: "Ordena la cuenta regresiva para vacaciones.",
              lines: ["from datetime import date", "vacaciones = date(2026, 12, 18)", "faltan = (vacaciones - date.today()).days", "print(\"Faltan\", faltan, \"días\")"],
              why: "Importar, crear la fecha, calcular y por último imprimir." },
            { t: "input", q: "¿Qué imprime este programa? Escríbelo como lo mostraría Python.",
              code: `from datetime import date, timedelta

print(date(2026, 1, 30) + timedelta(days=3))`,
              a: ["2026-02-02", "2026-2-2", "02/02/2026", "2/2/2026"],
              why: "30 y 31 de enero, y luego 1 y 2 de febrero. Python lo escribe como <code>2026-02-02</code>." },
            { t: "mc", q: "En la cuenta regresiva, si <code>faltan</code> sale negativo, ¿qué significa?",
              ops: ["La fecha ya pasó", "Hay un error en Python", "Faltan muchísimos días", "El año es bisiesto"], a: 0,
              why: "Restar una fecha pasada menos hoy da un número negativo." },
            { t: "fill", q: "Completa para calcular la fecha en que cumples 5000 días de vida.",
              code: `from datetime import date, timedelta

nacimiento = date(2014, 3, 15)
dia_5000 = nacimiento + ___(days=5000)`,
              opts: [["timedelta", "date", "days", "time"]], a: ["timedelta"],
              why: "Para sumar días a una fecha se usa <code>timedelta</code>." },
            { t: "input", q: "¿Qué imprime este programa?",
              code: `from datetime import date

print((date(2027, 1, 1) - date(2026, 12, 25)).days)`,
              a: ["7"], why: "Del 25 de diciembre al 1 de enero hay 7 días." }
          ]
        },
        {
          id: "3-3", titulo: "El cronómetro", meta: "time.time() y time.sleep()",
          leccion: [
            { t: "El cronómetro de Python",
              p: "<code>time.time()</code> da los segundos que han pasado desde 1970. Ese número solo no dice mucho; lo útil es restar dos lecturas para medir cuánto tardó algo.",
              code: `import time

inicio = time.time()
input("Presiona Enter")
fin = time.time()
print("Tardaste", round(fin - inicio, 2), "segundos")`,
              run: "cronometro" },
            { t: "Pausas",
              p: "<code>time.sleep(2)</code> detiene el programa 2 segundos. Con un número al azar, nadie sabe cuándo aparecerá el «¡YA!»: así funciona el juego de reflejos.",
              code: `import time
import random

time.sleep(random.randint(2, 5))
print("¡YA!")` }
          ],
          retos: [
            { t: "sim", game: "reflejos", q: "Prueba de reflejos: tres rondas. Toca la pantalla en cuanto se ponga verde.",
              why: "El programa guarda <code>time.time()</code> al aparecer el «¡YA!» y lo resta del momento en que tocas." },
            { t: "mc", q: "¿Qué hace <code>time.sleep(3)</code>?",
              ops: ["Pausa el programa 3 segundos", "Apaga el iPad 3 minutos", "Mide 3 segundos y los imprime", "Repite el programa 3 veces"], a: 0,
              why: "<code>sleep</code> significa «dormir»: el programa espera y luego sigue." },
            { t: "mc", q: "Guardaste <code>inicio</code> y <code>fin</code> con <code>time.time()</code>. ¿Cómo sabes cuánto tardó?",
              ops: ["inicio - fin", "fin - inicio", "fin + inicio", "time.sleep(fin)"], a: 1,
              why: "El momento final menos el inicial da los segundos transcurridos (positivos)." },
            { t: "mc", q: "En el juego de reflejos, ¿para qué sirve <code>if reaccion &lt; 0.1</code>?",
              ops: ["Para atrapar a quien presiona antes de tiempo", "Para que el juego vaya más rápido", "Para redondear el tiempo", "Para elegir un número al azar"], a: 0,
              why: "Nadie reacciona en menos de 0.1 segundos: si pasa, presionó antes del «¡YA!»." },
            { t: "fill", q: "Completa para pausar el programa dos segundos.",
              code: `import time

time.___(2)`,
              opts: [["sleep", "stop", "wait", "pause"]], a: ["sleep"],
              why: "La función se llama <code>sleep</code>." },
            { t: "bug", q: "El error aparece en la última línea, pero nace en otra. Toca la línea donde está el verdadero error.",
              code: `import time

inicio = time.time
input("Presiona Enter")
print(time.time() - inicio)`,
              a: 2, why: "Faltan los paréntesis: <code>time.time</code> es la herramienta y <code>time.time()</code> es usarla. Sin ellos, <code>inicio</code> no guarda un número." }
          ]
        }
      ],
      misiones: [
        { id: "m3-1", q: "Escribe <code>dias_entre(inicio, fin)</code> que <b>devuelva</b> cuántos días hay entre dos fechas.",
          start: `from datetime import date

def dias_entre(inicio, fin):
    return 0  # cambia esta línea
`,
          tests: `_t(dias_entre(date(2026, 12, 1), date(2026, 12, 25)) == 24, "Del 1 al 25 de diciembre deberían ser 24 días")
_t(dias_entre(date(2026, 1, 1), date(2027, 1, 1)) == 365, "De un año nuevo al siguiente deberían ser 365 días")`,
          hint: "<code>return (fin - inicio).days</code>" },
        { id: "m3-2", q: "Escribe <code>en_una_semana(fecha)</code> que <b>devuelva</b> la fecha 7 días después.",
          start: `from datetime import date, timedelta

def en_una_semana(fecha):
    return fecha  # cambia esta línea
`,
          tests: `_t(en_una_semana(date(2026, 12, 5)) == date(2026, 12, 12), "Del 5 de diciembre, una semana después es el 12")
_t(en_una_semana(date(2026, 12, 25)) == date(2027, 1, 1), "Del 25 de diciembre, una semana después es el 1 de enero")`,
          hint: "<code>return fecha + timedelta(days=7)</code>" },
        { id: "m3-3", q: "Escribe <code>dia_semana(fecha)</code> que <b>devuelva</b> el nombre del día en español: <code>\"lunes\"</code>, <code>\"martes\"</code>…",
          start: `from datetime import date

def dia_semana(fecha):
    dias = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
    return ""  # cambia esta línea
`,
          tests: `_t(dia_semana(date(2026, 12, 25)) == "viernes", "La Navidad de 2026 cae en viernes")
_t(dia_semana(date(2026, 12, 7)) == "lunes", "El 7 de diciembre de 2026 es lunes")
_t(dia_semana(date(2026, 12, 13)) == "domingo", "El 13 de diciembre de 2026 es domingo")`,
          hint: "Usa el número de <code>fecha.weekday()</code> como posición en la lista: <code>dias[fecha.weekday()]</code>." }
      ]
    }
  ],

  /* El jefe final: preguntas mezcladas de los tres mundos. */
  jefe: {
    nombre: "El Dragón del Bug", vida: 10, corazones: 3,
    preguntas: [
      { t: "input", q: "¿Qué imprime?", code: `def misterio(a, b):
    return a * 2 + b

print(misterio(3, 4))`, a: ["10"], why: "3 × 2 + 4 = 10." },
      { t: "input", q: "¿Qué imprime?", code: `def doble(n):
    return n * 2

def suma_tres(n):
    return n + 3

print(suma_tres(doble(5)))`, a: ["13"], why: "<code>doble(5)</code> da 10 y <code>suma_tres(10)</code> da 13." },
      { t: "input", q: "¿Cuántos valores distintos puede dar <code>random.randint(10, 20)</code>?", a: ["11"], why: "Del 10 al 20, contando los extremos: 11." },
      { t: "input", q: "¿Qué imprime?", code: `from datetime import date

inicio = date(2026, 12, 1)
fin = date(2026, 12, 25)
print((fin - inicio).days)`, a: ["24"], why: "25 − 1 = 24 días." },
      { t: "mc", q: "¿Qué número NUNCA puede dar <code>random.randint(1, 6)</code>?", ops: ["1", "6", "0", "3"], a: 2, why: "Va del 1 al 6: el 0 queda fuera." },
      { t: "mc", q: "¿Qué aparece en pantalla?", code: `def doble(n):
    print(n * 2)

x = doble(3)
print(x)`, ops: ["6 y luego 6", "6 y luego None", "Solo 6", "Un error"], a: 1, why: "Sin <code>return</code>, <code>x</code> es <code>None</code>." },
      { t: "bug", q: "Toca la línea con el error.", code: `def volar()
    print("¡Despegue!")

volar()`, a: 0, why: "Faltan los dos puntos al final del <code>def</code>." },
      { t: "mc", q: "<code>dado = random.randint(1, 6)</code> marca <code>NameError</code>. ¿Qué falta?", ops: ["import random", "def dado():", "return dado", "print(dado)"], a: 0, why: "Sin <code>import random</code>, Python no conoce el módulo." },
      { t: "mc", q: "¿Qué hace <code>time.sleep(2)</code>?", ops: ["Pausa 2 segundos", "Mide 2 segundos", "Repite 2 veces", "Apaga el programa"], a: 0, why: "Detiene el programa 2 segundos y luego continúa." },
      { t: "input", q: "¿Qué imprime?", code: `def f(x):
    return x + x

print(f(f(2)))`, a: ["8"], why: "<code>f(2)</code> da 4 y <code>f(4)</code> da 8." },
      { t: "mc", q: "Si <code>fecha.weekday()</code> da 6, ¿qué día es?", ops: ["Sábado", "Domingo", "Lunes", "Viernes"], a: 1, why: "0 es lunes, así que 6 es domingo." },
      { t: "mc", q: "¿Qué imprime?", code: `def presentar(nombre, nivel):
    print(nombre, "está en el nivel", nivel)

presentar(3, "Ana")`, ops: ["Ana está en el nivel 3", "3 está en el nivel Ana", "Un error", "Nada"], a: 1, why: "El orden manda: 3 entra en <code>nombre</code>." },
      { t: "mc", q: "¿Qué imprime <code>print(date(2026, 12, 30) + timedelta(days=5))</code>?", ops: ["2026-12-35", "2027-01-04", "2027-01-05", "2026-01-04"], a: 1, why: "30 y 31 de diciembre, luego 1, 2, 3 y 4 de enero de 2027." },
      { t: "bug", q: "Toca la línea con el error.", code: `secreto = 7
intento = 7
if intento = secreto:
    print("¡Ganaste!")`, a: 2, why: "Para comparar se usa <code>==</code>." }
    ]
  },

  /* Insignias: id, nombre, cómo se gana. El dibujo de cada una está en index.html. */
  insignias: [
    { id: "arq", nombre: "Arquitecto de funciones", como: "Completa los 3 niveles de la Forja" },
    { id: "azar", nombre: "Maestro del azar", como: "Completa los 3 niveles del Bosque" },
    { id: "tiempo", nombre: "Viajero del tiempo", como: "Completa los 3 niveles de la Torre" },
    { id: "leyenda", nombre: "Leyenda de Python", como: "Derrota al Dragón del Bug" },
    { id: "racha", nombre: "Racha imparable", como: "5 respuestas correctas seguidas a la primera" },
    { id: "bugs", nombre: "Cazabugs", como: "Encuentra 5 bugs" },
    { id: "rayo", nombre: "Reflejos de rayo", como: "Reacciona en menos de 0.30 s" },
    { id: "estratega", nombre: "Estratega", como: "Adivina el número en 7 intentos o menos" },
    { id: "codigo", nombre: "Código vivo", como: "Supera una misión de código" },
    { id: "perfecto", nombre: "Tres estrellas", como: "Consigue 3 estrellas en 3 niveles" }
  ],

  rangos: [
    { min: 0, nombre: "Aprendiz" },
    { min: 200, nombre: "Talento" },
    { min: 450, nombre: "Estrella" },
    { min: 750, nombre: "Prodigio" },
    { min: 1100, nombre: "Leyenda" }
  ]
};
