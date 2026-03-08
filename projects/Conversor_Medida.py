def converter_medidas(metros):
    centimetros = metros * 100
    milimetros = metros * 1000
    return centimetros, milimetros


def main():
    valor_metros = float(input("digite um valor em metros: "))
    centimetros, milimetros = converter_medidas(valor_metros)
    print(f"{valor_metros} metros equivalem a {centimetros} centimetros e {milimetros} milimetros.")


if __name__ == "__main__":
    main()
