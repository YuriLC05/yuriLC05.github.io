numero_1 = int(input("digite o seu numero inteiro: "))
numero_2 = int(input("digite o seu numero inteiro: "))
numero_3 = int(input("digite o seu numero inteiro: "))
if numero_1 > numero_2 and numero_1 > numero_3:
    print(f"{numero_1} e o maior numero")
if numero_2 > numero_1 and numero_2 > numero_3:
    print(f"{numero_2} e o maior numero")
if numero_3 > numero_1 and numero_3 > numero_2:
    print(f"{numero_3} e o maior numero")
if numero_1 < numero_2 and numero_1 < numero_3:
    print(f"{numero_1} e o menor numero")
if numero_2 < numero_1 and numero_2 < numero_3:
    print(f"{numero_2} e o menor numero")
if numero_3 < numero_1 and numero_3 < numero_2:
    print(f"{numero_3} e o menor numero")
