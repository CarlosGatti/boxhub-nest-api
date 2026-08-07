import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaUpdateInput } from './defined-instagram-media-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';

@ArgsType()
export class UpdateOneDefinedInstagramMediaArgs {

    @Field(() => DefinedInstagramMediaUpdateInput, {nullable:false})
    @Type(() => DefinedInstagramMediaUpdateInput)
    data!: DefinedInstagramMediaUpdateInput;

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;
}
