SISTEMA:

El proyecto trata de recrear el juego tradicional de piedra, papel y tijera. Como funciona es que dentro del canvas aparecen unas bolas que van luchando entre si, cada bola pertenece a uno de los tres bandos. Las bolas al chocarse pueden convertirse en bolas del otro bando. Gana aquel que tenga todas las bolas en su dominio.

COLISION:

Para la colision de las bolas he utilizado la suma de los radios de las dos bolas y la disrtancia que les separa, para saber la distancia he hecho la hipotenusa a partir de su distancia en x y en y. A partir de ahí ha sido comparar y si detecta que ha sido una colision las velocidades de las pelotas cambian. Para las explosiones he creado una classe particula la cual va dibujando particulas con una vida determinada y de un color determinado.

EXTENSIONES:

En este caso he añadido una funcion de apuesta, al principio al usuario se le pregunta que bando cree que va a ganar, de esta forma el usuario puede perder o ganar, también hay un sonido de victoria y de derrota. He añadido tambien una interacción para que los audios se puediesen escuchar. En el caso del ruido del colision he utilizado el oscilador ya que sino el audio del ordenador dejaba de funcionar.

DIFICULTADES:

He tenido varias dificultades en este proyecto, pero la más importante ha sido el tema del audio, no se porque no se me escuchaba y habia hecho un monton de pruebas, pero no llegaba a la solucion. Finalmente he podido solucionarlo ha partir de ciertas interacciones.
