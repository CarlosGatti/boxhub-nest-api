import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaCreateInput } from './defined-instagram-media-create.input';
import { DefinedInstagramMediaUpdateInput } from './defined-instagram-media-update.input';

@ArgsType()
export class UpsertOneDefinedInstagramMediaArgs {

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;

    @Field(() => DefinedInstagramMediaCreateInput, {nullable:false})
    @Type(() => DefinedInstagramMediaCreateInput)
    create!: DefinedInstagramMediaCreateInput;

    @Field(() => DefinedInstagramMediaUpdateInput, {nullable:false})
    @Type(() => DefinedInstagramMediaUpdateInput)
    update!: DefinedInstagramMediaUpdateInput;
}
