import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty({ message: 'O título é obrigatório' })
  @IsString({ message: 'O título deve ser um texto' })
  title: string;

  @IsNotEmpty({ message: 'O conteúdo é obrigatório' })
  @IsString({ message: 'O conteúdo deve ser um texto' })
  content: string;

  @IsNotEmpty({ message: 'O usuário é obrigatório' })
  @IsInt({ message: 'O userId deve ser um número inteiro' })
  userId: number;
}