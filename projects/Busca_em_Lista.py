produtos = ("Banana", "Maçã", "Laranja", "Pera", "Uva")
produto_busca = input("digite o nome do produto que deseja buscar: ")
if produto_busca in produtos:
    print(f"O produto '{produto_busca}' está na lista.")
else:
    print(f"O produto '{produto_busca}' não está na lista.")
