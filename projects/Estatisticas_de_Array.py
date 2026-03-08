numeros = []
for i in range(5):
    numero = float(input(f"Digite o número {i + 1}: "))
    numeros.append(numero)
maior = max(numeros)
menor = min(numeros)
media = sum(numeros) / len(numeros)
print(f"O maior valor é: {maior}")
print(f"O menor valor é: {menor}")
print(f"A media aritmética é: {media}")
