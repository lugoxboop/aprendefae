# Lo que dice la voz en LG12-LG24 (cifras en palabras). El subtítulo con cifras está en macro/src/videos/lgNN/guion.txt.
# LG14 se narró después con «cuatro años» (narración lg14-cuatro-anios).
import json
G = {
"lg12-plan4-tiempo-extra": """Ocho trabajadores fijos, y cuando falte, horas extra. ¿Será este el plan ganador?

Es el plan cuatro, el del problema resuelto trece punto uno. Tomás deja ocho trabajadores: cuarenta unidades al día.

Enero: veintidós días por cuarenta, ochocientas ochenta. Pide novecientas. Faltan veinte.

Lo que falta se hace en tiempo extra. Lo que sobra va a la bodega.

Abril arranca con sesenta en bodega, produce ochocientas cuarenta y pide mil doscientas. Faltan trescientas.

En el semestre son mil doscientas cuarenta unidades en tiempo extra.

Cada una toma uno coma seis horas, y la hora extra cuesta diecisiete dólares. ¿Cuánto cuesta el tiempo extra?

Mil doscientas cuarenta por uno coma seis: mil novecientas ochenta y cuatro horas. Por diecisiete: treinta y tres mil setecientos veintiocho dólares.

Súmale la nómina regular, setenta y nueve mil trescientos sesenta, y cuatrocientos de bodega.

Plan cuatro: ciento trece mil cuatrocientos ochenta y ocho. El plan dos sigue ganando.

Ahora tú: arma esta hoja en Excel. Ocho trabajadores, y cuando falte, horas extra.""",

"lg13-colchon-caj": """Siempre guarda un colchón. ¿Entonces tiene que producir más de lo que vende?

CA y J, otra fábrica, nunca deja la bodega vacía: guarda un inventario de seguridad del veinticinco por ciento de la demanda del mes.

Enero pide mil ochocientas. Su colchón: cuatrocientas cincuenta.

Y arranca el mes con cuatrocientas en bodega.

Entonces produce la demanda, más el colchón, menos lo que ya tiene. ¿Cuánto produce en enero?

Mil ochocientas, más cuatrocientas cincuenta, menos cuatrocientas: mil ochocientas cincuenta.

Eso se llama requerimiento de producción.

Febrero arranca con el colchón de enero, cuatrocientas cincuenta. Y así, mes a mes.

Al sumar el semestre, el requerimiento da ocho mil: lo mismo que la demanda.

El colchón no se pierde: pasa de un mes al siguiente.

Ahora tú: calcula los seis meses en Excel. Demanda, más colchón, menos inventario inicial.""",

"lg14-tipos-componentes": """Unos preguntan cuántas cafeteras pedir la próxima semana. Otros, si hace falta otra planta en tres años. ¿Es el mismo pronóstico?

Lía pronostica la demanda de una marca de cafeteras, y le llegan pedidos de todas las áreas.

Corto plazo y un solo artículo, como cuántas pedir para Atlanta la próxima semana: eso es un pronóstico táctico.

Mediano y largo plazo, con la demanda sumada, como cuánto se venderá el próximo año: eso es estratégico.

Para pronosticar, Lía mira cuatro años de ventas, y ve seis caras.

Un nivel alrededor del que todo se mueve: el promedio. Un crecimiento sostenido: la tendencia.

Algo que se repite cada diciembre: lo estacional. Una caída cada varios años, con la economía: lo cíclico.

Una semana vende treinta y la otra cincuenta y cinco, sin causa. ¿Eso es estacional, o aleatorio?

Aleatorio: no se repite, y nadie lo explica.

Y la sexta cara: si una semana vende alto, la siguiente suele vender alto también. Eso es autocorrelación.

Ahora tú: clasifica cada pedido, y cada nota de ventas.""",

"lg15-tendencia": """Las ventas suben cada mes, y el pronóstico siempre llega tarde. ¿Qué le falta?

Lía usa suavización exponencial, pero sus cafeteras se venden más y más. El pronóstico simple se queda atrás.

Le falta la tendencia: cuánto sube cada mes.

El mes pasado pronosticó ciento diez, con una tendencia de diez. Se vendieron ciento quince.

Primero suaviza como siempre, con alfa cero coma dos: ciento diez, más cero coma dos por cinco. Ciento once.

Luego corrige la tendencia con delta, cero coma tres: diez, más cero coma tres por lo que subió, de ciento diez a ciento once. Diez coma tres.

¿El pronóstico del próximo mes es ciento once, o ciento veintiuno coma tres?

Ciento veintiuno coma tres: ciento once, más la tendencia, diez coma tres.

Eso es la suavización exponencial con tendencia: alfa para el nivel, y delta para la subida.

Ahora el pronóstico persigue la subida, en vez de quedarse atrás.

Ahora tú: el mes siguiente se vendieron ciento veinte. Repite los tres pasos.""",

"lg16-regresion-estaciones": """Doce trimestres de ventas que crecen. ¿Cuánto se venderá en el trimestre trece?

Lía traza una recta por los doce puntos: la regresión lineal. Y es igual a a, más b por t.

La pendiente, b, dice cuánto sube cada trimestre: trescientos cincuenta y nueve coma seis.

La intersección, a: cuatrocientos cuarenta y uno coma sesenta y siete.

Para el trimestre trece: a, más b por trece. Cinco mil ciento dieciséis coma cinco.

Pero las ventas no suben parejo: en verano se vende más que en invierno.

Un año vendió mil: doscientas cincuenta por estación, en promedio. El verano vendió trescientas cincuenta.

Su factor estacional: trescientos cincuenta entre doscientos cincuenta. Uno coma cuatro.

Si el año próximo se esperan mil cien, ¿cuánto se pronostica para el verano?

Mil cien entre cuatro, doscientas setenta y cinco, por uno coma cuatro: trescientas ochenta y cinco.

Ahora tú: calcula la recta y los cuatro factores en Excel.""",

"lg17-cualitativas": """Una cafetera nueva. Cero ventas en la historia. ¿Cómo se pronostica lo que nunca se ha vendido?

Lía no tiene datos, así que usa el juicio. Pero organizado.

Uno: preguntarle al cliente. Encuestar a quinientas personas: investigación de mercado.

Dos: sentar a ventas, finanzas y gerencia hasta acordar una cifra: consenso de panel.

Tres: mirar un producto parecido, como la tostadora: analogía histórica.

Cuatro: expertos anónimos responden por rondas. ¿Eso es consenso de panel, o Delphi?

Delphi: anónimo y por rondas, hasta que las cifras se acercan. Así nadie se deja llevar por el jefe.

Y algo más: la cadena de tiendas y la marca comparten sus pronósticos, y planean juntas el resurtido.

Eso es C-P-F-R: planeación, pronóstico y resurtido en colaboración.

Sin historia no se adivina: se pronostica con juicio organizado.

Ahora tú: identifica qué técnica usa cada equipo.""",

"lg18-tipos-inventario": """Láminas de acero, cafeteras a medio armar, aceite para las máquinas y cajas listas para enviar. Todo es inventario. ¿Todo es igual?

Rita es jefa de inventarios de una distribuidora. Hoy recorre la fábrica de un cliente.

Al entrar: láminas y tornillos que aún no se transforman. Materia prima.

En la línea: carcasas pintadas, esperando el motor. Trabajo en proceso.

Junto a las máquinas: repuestos, guantes y aceite. ¿Eso es materia prima, o M-R-O?

M-R-O: mantenimiento, reparación y operación. No va dentro de la cafetera, pero sin eso la planta se detiene.

Y al final: cafeteras empacadas, listas para enviar. Producto terminado.

Cuatro tipos, y todos cuestan: guardarlos inmoviliza dinero, espacio y cuidado.

Por eso Rita no controla todo igual.

Ahora tú: recorre la fábrica y clasifica cada cosa.""",

"lg19-abc-conteo": """Diez artículos en la bodega. Dos de ellos mueven casi tres cuartas partes del dinero. ¿Cuáles vigilarías?

Silicon Chips le pide a Rita ordenar su inventario. Para cada artículo: unidades al año, por costo. Su volumen anual en dinero.

Ordenados de mayor a menor, la sorpresa: dos artículos suman el setenta y dos por ciento del dinero. Esos son clase A.

Los tres siguientes, el veintitrés por ciento: clase B.

Y la mitad de los artículos, apenas el cinco por ciento: clase C.

Eso es el análisis A-B-C: pocos artículos valen mucho, y muchos valen poco.

Y sirve para contar. Cole's Trucks tiene cinco mil artículos, y no quiere cerrar la bodega para hacer inventario.

Cuenta un poco cada día: los A cada mes, los B cada trimestre, los C cada seis meses. Eso es el conteo cíclico.

Quinientos A en veinte días: veinticinco al día. ¿Y los mil setecientos cincuenta B, en sesenta días?

Veintinueve al día. Con veintitrés C, son setenta y siete artículos diarios.

Ahora tú: calcula el volumen de Silicon Chips, y clasifícalo.""",

"lg20-eoq": """Pedir mucho llena la bodega. Pedir poco te tiene pidiendo todo el tiempo. ¿Cuánto pedir?

Sharp vende mil cajas de agujas al año. Cada pedido le cuesta diez dólares. Guardar una caja un año, cincuenta centavos.

Si pide más seguido, sube el costo de ordenar. Si pide en lotes grandes, sube el de mantener.

El punto justo es donde los dos se cruzan: la cantidad económica de pedido, E-O-Q.

Raíz de: dos, por la demanda, por el costo de ordenar, entre el costo de mantener.

Raíz de dos por mil por diez, entre cero coma cinco. ¿Cuarenta mil, o doscientas?

Doscientas: hay que sacar la raíz. Son cinco pedidos al año, uno cada cincuenta días.

Ordenar cuesta cincuenta dólares. Mantener, cincuenta. Total: cien.

Y si la demanda real resulta de mil quinientas, pedir de a doscientas cuesta ciento veinticinco: apenas dos por ciento más que lo mejor posible. El modelo es robusto.

Ahora tú: calcula la E-O-Q de Sharp en Excel.""",

"lg21-punto-reorden": """¿Con cuántos iPods en el estante hay que volver a pedir? No es cuando se acaban.

Una tienda vende ocho mil iPods al año, en doscientos cincuenta días hábiles. Treinta y dos al día.

El proveedor tarda tres días en entregar.

Si Rita pide cuando el estante queda vacío, pasa tres días sin nada que vender.

Tiene que pedir antes: con lo justo para cubrir esos tres días.

¿Pide con treinta y dos en el estante, o con noventa y seis?

Noventa y seis: treinta y dos al día, por tres días de entrega.

Ese es el punto de reorden: demanda diaria, por tiempo de entrega.

Y si quiere un día de colchón, suma treinta y dos más: pide con ciento veintiocho.

El punto de reorden dice cuándo pedir. La E-O-Q dice cuánto.

Ahora tú: calcula el punto de reorden de la tienda.""",

"lg22-producir-descuentos": """Doscientos tapones llegan de golpe. Pero si los fabricas tú, llegan de a poco. ¿El lote debe cambiar?

Nathan produce ocho tapones al día, mientras vende cuatro. La bodega se llena despacio, porque mientras produce, también vende.

Por eso la fórmula se ajusta: el costo de mantener se multiplica por uno menos d entre p. Uno menos cuatro octavos: cero coma cinco.

El lote económico sube de doscientos a doscientos ochenta y tres. Y la bodega nunca pasa de ciento cuarenta y uno.

Otro caso: Wohl's compra cinco mil carritos al año, y el proveedor baja el precio si pide mil, o dos mil.

Con cada precio se calcula la E-O-Q, y si no alcanza el descuento, sube al mínimo del rango.

Setecientos a cinco dólares: veinticinco mil setecientos al año. Mil a cuatro ochenta: veinticuatro mil setecientos veinticinco.

¿Pedir dos mil a cuatro setenta y cinco sale más barato?

No: guardar dos mil sube el total a veinticuatro mil ochocientos veintidós. Gana pedir mil.

Ahora tú: costea las tres opciones de Wohl's.""",

"lg23-inventario-seguridad": """Quedarse sin un marco cuesta cuarenta dólares. Guardar uno de más, cinco. ¿Cuánto colchón vale la pena?

Una óptica pide con punto de reorden de cincuenta, pero la demanda durante la entrega varía: de treinta a setenta.

Sin colchón, faltan marcos cuando la demanda es sesenta o setenta. Al año, eso cuesta novecientos sesenta dólares.

Con un colchón de diez, solo faltan si llega a setenta: doscientos noventa en total.

Con veinte, nunca faltan. Solo se paga guardarlos: cien dólares.

Gana el colchón de veinte. El nuevo punto de reorden: cincuenta más veinte, setenta.

A veces no hay un costo de faltante, sino una meta: un hospital quiere tener el producto el noventa y cinco por ciento de las veces.

Para ese nivel de servicio, Z es uno coma sesenta y cinco. ¿Más nivel de servicio pide más colchón, o menos?

Más. Inventario de seguridad: Z por la desviación. Uno coma sesenta y cinco por diez: dieciséis coma cinco.

Con una demanda media de trescientos cincuenta, el hospital pide con trescientos sesenta y siete.

Ahora tú: compara los tres colchones de la óptica.""",

"lg24-sistemas-q-p": """Una bodega pide cuando baja el saldo. La otra, cada dos semanas, pase lo que pase. ¿Cuál necesita más colchón?

En el sistema Q, la cantidad es fija: siempre doscientas, en cuanto el saldo toca el punto de reorden. Hay que vigilar el saldo todo el tiempo.

En el sistema P, el periodo es fijo: cada dos semanas se revisa y se pide lo que falte para llegar a la meta.

Entre revisiones nadie mira. Por eso el sistema P necesita más inventario de seguridad.

Y hay productos que solo sirven un día: los periódicos de Chris.

Los vende a uno veinticinco, le cuestan setenta centavos, y los que sobran se recuperan a treinta.

Faltar le hace perder cincuenta y cinco centavos. Sobrar, cuarenta.

Nivel de servicio: cincuenta y cinco, entre cincuenta y cinco más cuarenta. Cero coma cinco siete nueve.

Vende ciento veinte en promedio. ¿Pide más, o menos de ciento veinte?

Un poco más: Z es cero coma veinte. Ciento veinte, más cero coma veinte por quince: ciento veintitrés.

Ahora tú: clasifica cada bodega en Q o en P.""",
}
if __name__ == "__main__":
    import sys
    p = sys.argv[1]
    d = json.load(open(p))
    ya = {n["id"] for n in d["narrar"]}
    for k, v in G.items():
        if k not in ya:
            d["narrar"].append({"id": k, "voz": "jBlmi27XRORxjPquUeCh", "modelo": "eleven_v3", "texto": v})
    json.dump(d, open(p, "w"), ensure_ascii=False, indent=2); open(p, "a").write("\n")
    print(sum(len(v) for v in G.values()), "caracteres")
