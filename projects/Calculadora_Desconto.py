preço = float(input("Digite o preço do produto: "))
desconto = float(input("digite o percentual de desconto: "))
valor_desconto = preço * (desconto / 100)
novo_preço = preço - valor_desconto
print(f"o novo preço do produto com {desconto}% de desconto e: R${novo_preço:.2f}")
