import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaUpdateWithoutIntegrationInput } from './defined-instagram-media-update-without-integration.input';
import { DefinedInstagramMediaCreateWithoutIntegrationInput } from './defined-instagram-media-create-without-integration.input';

@InputType()
export class DefinedInstagramMediaUpsertWithWhereUniqueWithoutIntegrationInput {

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;

    @Field(() => DefinedInstagramMediaUpdateWithoutIntegrationInput, {nullable:false})
    @Type(() => DefinedInstagramMediaUpdateWithoutIntegrationInput)
    update!: DefinedInstagramMediaUpdateWithoutIntegrationInput;

    @Field(() => DefinedInstagramMediaCreateWithoutIntegrationInput, {nullable:false})
    @Type(() => DefinedInstagramMediaCreateWithoutIntegrationInput)
    create!: DefinedInstagramMediaCreateWithoutIntegrationInput;
}
