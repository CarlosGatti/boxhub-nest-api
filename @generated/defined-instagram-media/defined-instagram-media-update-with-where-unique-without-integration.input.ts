import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaUpdateWithoutIntegrationInput } from './defined-instagram-media-update-without-integration.input';

@InputType()
export class DefinedInstagramMediaUpdateWithWhereUniqueWithoutIntegrationInput {

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;

    @Field(() => DefinedInstagramMediaUpdateWithoutIntegrationInput, {nullable:false})
    @Type(() => DefinedInstagramMediaUpdateWithoutIntegrationInput)
    data!: DefinedInstagramMediaUpdateWithoutIntegrationInput;
}
