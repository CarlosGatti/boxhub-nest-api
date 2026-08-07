import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDefinedInstagramMediaOrThrowArgs {

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;
}
