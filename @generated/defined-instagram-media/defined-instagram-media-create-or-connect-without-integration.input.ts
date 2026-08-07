import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaCreateWithoutIntegrationInput } from './defined-instagram-media-create-without-integration.input';

@InputType()
export class DefinedInstagramMediaCreateOrConnectWithoutIntegrationInput {

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;

    @Field(() => DefinedInstagramMediaCreateWithoutIntegrationInput, {nullable:false})
    @Type(() => DefinedInstagramMediaCreateWithoutIntegrationInput)
    create!: DefinedInstagramMediaCreateWithoutIntegrationInput;
}
