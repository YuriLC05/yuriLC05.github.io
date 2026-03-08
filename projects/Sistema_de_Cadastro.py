nome = input("Digite o nome do aluno: ")
idade = int(input("Digite a idade do aluno: "))
notas = []
for i in range(3):
    nota = float(input(f"Digite a nota {i + 1}: "))
    notas.append(nota)

class aluno:
    def __init__(self, nome, idade, notas):
        self.nome = nome
        self.idade = idade
        self.notas = notas

    def calcular_media(self):
        return sum(self.notas) / len(self.notas)

    def verificar_aprovacao(self):
        media = self.calcular_media()
        if media >= 7:
            return "Aprovado"
        else:
            return "Reprovado"

aluno1 = aluno(nome, idade, notas)
media_final = aluno1.calcular_media()
situacao = aluno1.verificar_aprovacao()
print(f"A média final do aluno {aluno1.nome} é: {media_final:.2f}")
print(f"O aluno {aluno1.nome} está: {situacao}")
