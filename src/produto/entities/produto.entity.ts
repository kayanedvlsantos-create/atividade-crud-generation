import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'tb_produtos' }) // Cria uma tabela chamada 'tb_produtos' no banco de dados
export class Produto {

    @PrimaryGeneratedColumn() // Cria uma chave primaria e auto-incrementa
    id!: number;

    @IsNotEmpty() // Verifica se o campo não está vazio
    @Column({ length: 100, nullable: false }) // Cria uma coluna chamada 'nome' do tipo string, com tamanho máximo de 100 caracteres e não permite valores nulos
    nome!: string;

    @IsNotEmpty() // Verifica se o campo não está vazio
    @Column({ length: 100, nullable: false }) // Cria uma coluna chamada 'marca' do tipo string, com tamanho máximo de 100 caracteres e não permite valores nulos
    marca!: string;

    @IsNotEmpty() // Verifica se o campo não está vazio
    @Column('decimal', { precision: 10, scale: 2, nullable: false }) // Cria uma coluna chamada 'preco' do tipo decimal, com precisão de 10 dígitos e escala de 2 casas decimais, e não permite valores nulos
    preco!: number;

    @UpdateDateColumn() // Cria uma coluna chamada 'data' do tipo date, que é atualizada automaticamente quando o registro é modificado
    data!: Date;
}